import { get, put, BlobPreconditionFailedError } from "@vercel/blob";
import { readFileSync, writeFileSync, renameSync } from "node:fs";
import { randomUUID } from "node:crypto";

const pathname = "pimpinan/account.json";
const local = ".env.maja-account.json";

function readLocal() {
  try { return JSON.parse(readFileSync(local, "utf8")); }
  catch (error) {
    if (error.code === "ENOENT") return null;
    throw error;
  }
}

export async function readAccount(seed) {
  if (!process.env.VERCEL) {
    const data = readLocal();
    return { data: data ?? seed, version: data?.revision };
  }
  if (!process.env.BLOB_READ_WRITE_TOKEN) throw new Error("Missing private storage");
  const result = await get(pathname, { access: "private", useCache: false });
  if (!result) return { data: seed };
  if (!result.blob.etag || !result.stream) throw new Error("Invalid account version");
  return { data: await new Response(result.stream).json(), version: result.blob.etag };
}

export async function saveAccount(data, version) {
  const next = { ...data, revision: randomUUID() };
  if (!process.env.VERCEL) {
    if (readLocal()?.revision !== version) return false;
    const tmp = local + "." + next.revision;
    writeFileSync(tmp, JSON.stringify(next), { flag: "wx", mode: 0o600 });
    renameSync(tmp, local);
    return true;
  }
  try {
    await put(pathname, JSON.stringify(next), {
      access: "private", addRandomSuffix: false, contentType: "application/json",
      allowOverwrite: !!version, ...(version ? { ifMatch: version } : {}),
    });
    return true;
  } catch (error) {
    if (error instanceof BlobPreconditionFailedError) return false;
    throw error;
  }
}
