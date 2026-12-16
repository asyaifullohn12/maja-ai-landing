import { createHmac, randomUUID } from "node:crypto";
import { setTimeout as pause } from "node:timers/promises";
import { get, put, BlobPreconditionFailedError } from "@vercel/blob";

const windowMs = 60_000;
const maxAttempts = 6;

// Use origin reads and conditional writes. Never switch to local state on a Vercel error.
export const privateStore = {
  async read(path) {
    if (!process.env.BLOB_READ_WRITE_TOKEN) throw new Error("Private store unavailable");
    const result = await get(path, {
      access: "private", useCache: false, abortSignal: AbortSignal.timeout(3500),
    });
    if (!result) return null;
    if (!result.stream || !result.blob.etag) throw new Error("Invalid limit record");
    const data = await new Response(result.stream).json();
    return { entries: data.entries, version: result.blob.etag };
  },
  async write(path, entries, version) {
    try {
      const result = await put(path, JSON.stringify({ entries, revision: randomUUID() }), {
        access: "private", addRandomSuffix: false, contentType: "application/json",
        allowOverwrite: !!version, ...(version ? { ifMatch: version } : {}),
        abortSignal: AbortSignal.timeout(3500),
      });
      if (!result.etag) throw new Error("Missing limit version");
      return result.etag;
    } catch (error) {
      if (error instanceof BlobPreconditionFailedError) return null;
      // Creating the same shard concurrently can also yield a generic conflict.
      if (!version && await privateStore.read(path)) return null;
      throw error;
    }
  },
};

// Local development and isolated tests only.
export function memoryStore() {
  const records = new Map();
  return {
    async read(path) { return records.get(path); },
    async write(path, entries, version) {
      if (records.get(path)?.version !== version) return null;
      const next = randomUUID();
      records.set(path, { entries, version: next });
      return next;
    },
  };
}

export function createLimiter(store, now = Date.now) {
  return async function reserve(ip, key) {
    const tag = createHmac("sha256", key).update("login-limit:" + ip).digest("hex");
    // Bound the number of objects without sharing limits between addresses.
    const path = "auth-limits/v1/" + tag.slice(0, 2) + ".json";
    const deadline = Date.now() + 8000;
    for (let n = 0; n < 9 && Date.now() < deadline; n++) {
      const record = await store.read(path);
      const time = now();
      const entries = {};
      if (record) {
        if (!record.version || !record.entries || Array.isArray(record.entries) ||
            typeof record.entries !== "object") throw new Error("Invalid limit data");
        for (const [id, timestamps] of Object.entries(record.entries)) {
          if (!Array.isArray(timestamps) || !timestamps.every(Number.isSafeInteger)) {
            throw new Error("Invalid limit timestamps");
          }
          const recent = timestamps.filter(t => t > time - windowMs);
          if (recent.length) entries[id] = recent;
        }
      }
      const recent = entries[tag] ?? [];
      if (recent.length >= maxAttempts) {
        return { retryAfter: Math.max(1, Math.ceil((Math.min(...recent) + windowMs - time) / 1000)) };
      }
      if (!recent.length && Object.keys(entries).length >= 256) throw new Error("Limit storage full");
      entries[tag] = [...recent, time];
      const version = await store.write(path, entries, record?.version);
      if (version) {
        return {
          async success() {
            // A later attempt must never be erased by a slow, successful request.
            const remaining = { ...entries };
            delete remaining[tag];
            try {
              await store.write(path, remaining, version);
            } catch {
              // Reservation is already durable. Leave it to expire on cleanup failure.
              console.warn("Login limit cleanup deferred");
            }
          },
        };
      }
      await pause(10 + Math.random() * 30);
    }
    throw new Error("Login limit contention");
  };
}

export const reserveAttempt = createLimiter(process.env.VERCEL ? privateStore : memoryStore());
