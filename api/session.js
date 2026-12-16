import { createHmac, randomBytes, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";

const derive = promisify(scrypt);
const attempts = new Map();
const minute = 60000;
let busy = 0;

function equal(a, b) {
  const left = Buffer.from(a), right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

// Best effort per function instance. Never retain passwords or request bodies.
function limited(ip) {
  const now = Date.now();
  for (const [key, value] of attempts) if (value.until <= now) attempts.delete(key);
  const entry = attempts.get(ip) || { count: 0, until: now + minute };
  if (attempts.size >= 5000 || entry.count >= 6 || busy >= 3) return true;
  entry.count++;
  attempts.set(ip, entry);
  return false;
}

export default function handler(req, res) {
  return session(req, res, process.env.MAJA_ACCOUNT);
}

export async function session(req, res, config) {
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
    if (!["POST","DELETE"].includes(req.method)) return end(405);
    if (req.headers["x-maja"] !== "demo" ||
        req.headers.origin !== (secure ? "https://" : "http://") + req.headers.host) return end(403);
    if (req.method === "DELETE") {
      setCookie("", 0);
      return end(200);
    }
  }
  const [email,salt,hash,key] = (config || "").trim().split(":");
  if (!email || !salt || hash?.length !== 128 || key?.length !== 64) return end(503);
  const sign = value => createHmac("sha256", key).update(value).digest("base64url");
  if (req.method === "GET") {
    const cookie = req.headers.cookie?.split(/; */).find(c => c.startsWith(name + "="));
    const [expires, id, signature] = cookie?.slice(name.length + 1).split(".") || [];
    if (!(Number(expires) > Date.now()) || !signature || !equal(signature, sign(expires + "." + id))) return end(401);
    return end(200, { email, expires: Number(expires) });
  }
  if (req.headers["content-type"] !== "application/json" || Number(req.headers["content-length"]) > 2048) return end(400);
  const ip = process.env.VERCEL ? req.headers["x-vercel-forwarded-for"] || req.headers["x-real-ip"] : req.socket.remoteAddress;
  if (limited(ip)) return end(429);
  let body;
  try {
    body = req.body;
    if (body === undefined) {
      let raw = "";
      for await (const chunk of req) {
        raw += chunk;
        if (raw.length > 2048) return end(413);
      }
      body = JSON.parse(raw);
    }
  } catch { return end(400); }
  if (typeof body?.password !== "string" || body.password.length > 128 ||
      typeof body.email !== "string" || body.email.trim().toLowerCase() !== email) return end(401);
  busy++;
  try {
    const digest = await derive(body.password, salt, 64, { N: 32768, maxmem: 67108864 });
    if (!equal(digest, Buffer.from(hash,"hex"))) return end(401);
  } finally { busy--; }
  attempts.delete(ip);
  const seconds = body.remember === true ? 604800 : 28800;
  const value = (Date.now() + seconds * 1000) + "." + randomBytes(16).toString("hex");
  setCookie(value + "." + sign(value), body.remember === true ? seconds : null);
  return end(200);
}
