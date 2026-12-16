import { reserveAttempt } from "../server/login-limit.js";
import { readAccount, saveAccount } from "../server/account.js";
import { createHmac, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const derive = promisify(scrypt);
const minute = 60000;
let busy = 0;

function equal(a, b) {
  const left = Buffer.from(a), right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

export default function handler(req, res) {
  return session(req, res, process.env.MAJA_ACCOUNT);
}

export async function session(req, res, config) {
  try { await handle(req, res, config); }
  catch {
    res.statusCode = 503;
    res.end("{}");
  }
}

async function handle(req, res, config) {
  res.setHeader("Cache-Control", "private, no-store");
  res.setHeader("Content-Type", "application/json");
  const end = (status, data = {}) => {
    res.statusCode = status;
    res.end(JSON.stringify(data));
  };
  const secure = !!process.env.VERCEL || !!req.socket?.encrypted;
  const name = secure ? "__Host-maja" : "maja";
  const setCookie = (value, lifetime) => res.setHeader("Set-Cookie",
    name + "=" + value + "; HttpOnly; Path=/; SameSite=Strict" +
    (secure ? "; Secure" : "") + (lifetime == null ? "" : "; Max-Age=" + lifetime));

  if (req.method !== "GET") {
    if (!["POST","PATCH","DELETE"].includes(req.method)) return end(405);
    if (req.headers["x-maja"] !== "demo" ||
        req.headers.origin !== (secure ? "https://" : "http://") + req.headers.host) return end(403);
    if (req.method === "DELETE") {
      setCookie("", 0);
      return end(200);
    }
  }
  const [email, initialSalt, initialHash, key] = (config || "").trim().split(":");
  if (!email || !initialSalt || initialHash?.length !== 128 || key?.length !== 64) return end(503);
  if (req.method !== "GET" && (req.headers["content-type"] !== "application/json" ||
      Number(req.headers["content-length"]) > 2048)) return end(400);
  const signedIn = req.method !== "POST";
  const cookie = req.headers.cookie?.split(/; */).find(c => c.startsWith(name + "="));
  const [expires, id, signature] = cookie?.slice(name.length + 1).split(".") || [];
  if (signedIn && (!(Number(expires) > Date.now()) || !signature || !id)) return end(401);
  async function reserve() {
    const ip = process.env.VERCEL
      ? req.headers["x-vercel-forwarded-for"] || req.headers["x-real-ip"]
      : req.socket.remoteAddress;
    if (typeof ip !== "string" || !ip.trim()) throw new Error("Missing client address");
    const attempt = await reserveAttempt(ip.trim(), key);
    if (attempt.retryAfter) res.setHeader("Retry-After", String(attempt.retryAfter));
    return attempt;
  }
  let attempt;
  if (!signedIn) {
    attempt = await reserve();
    if (attempt.retryAfter) return end(429);
  }
  const { data, version } = await readAccount({
    salt: initialSalt, hash: initialHash,
    profile: { name: "Pimpinan Demo", position: "Sekretaris Daerah", unit: "Sekretariat Daerah" },
  });
  const { salt, hash, profile } = data;
  const sign = value => createHmac("sha256", key).update(salt + "." + value).digest("base64url");
  if (signedIn && !equal(signature, sign(expires + "." + id))) return end(401);
  if (req.method === "GET") return end(200, { email, profile, expires: Number(expires) });
  let body;
  try {
    body = req.body;
    if (body === undefined) {
      const chunks = [];
      let bytes = 0;
      for await (const chunk of req) {
        bytes += chunk.length;
        if (bytes > 2048) return end(413);
        chunks.push(chunk);
      }
      body = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    } else if (Buffer.byteLength(JSON.stringify(body)) > 2048) return end(413);
  } catch { return end(400); }
  if (signedIn && body?.action === "profile") {
    const updated = {};
    for (const field of ["name", "position", "unit"]) {
      const value = body[field];
      if (typeof value !== "string" || value.length > 120 || /[\x00-\x1f]/.test(value)) return end(400);
      updated[field] = value.trim();
    }
    if (!updated.name) return end(400);
    if (!await saveAccount({ ...data, profile: updated }, version)) return end(409);
    return end(200, { profile: updated });
  }
  if (signedIn) {
    if (body?.action !== "password" || typeof body.newPassword !== "string" ||
        body.newPassword.trim().length < 8 || body.newPassword.length > 128 ||
        body.newPassword === body.password) return end(400);
    attempt = await reserve();
    if (attempt.retryAfter) return end(429);
  } else if (typeof body?.email !== "string" || body.email.trim().toLowerCase() !== email) return end(401);
  if (typeof body?.password !== "string" || body.password.length > 128) return end(401);
  // Check immediately before starting scrypt, after the asynchronous storage read.
  if (busy >= 3) return end(429);
  const options = { N: 32768, maxmem: 67108864 };
  busy++;
  try {
    const digest = await derive(body.password, salt, 64, options);
    if (!equal(digest, Buffer.from(hash,"hex"))) return end(signedIn ? 403 : 401);
    if (signedIn) {
      const nextSalt = randomBytes(16).toString("hex");
      const nextHash = await derive(body.newPassword, nextSalt, 64, options);
      if (!await saveAccount({ ...data, salt: nextSalt, hash: nextHash.toString("hex") }, version)) return end(409);
    }
  } finally { busy--; }
  await attempt.success();
  if (signedIn) {
    setCookie("", 0);
    return end(200);
  }
  const seconds = body.remember === true ? 604800 : 28800;
  const value = (Date.now() + seconds * 1000) + "." + randomBytes(16).toString("hex");
  setCookie(value + "." + sign(value), body.remember === true ? seconds : null);
  return end(200);
}
