import test from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { createLimiter, memoryStore } from "../server/login-limit.js";

const key = randomUUID();
const client = "test-client";

test("independent handlers share six slots under concurrent writes", async () => {
  const shared = memoryStore();
  const instances = Array.from({length: 12}, () => createLimiter(shared, () => 1000));
  const results = await Promise.all(instances.map(reserve => reserve(client, key)));
  assert.equal(results.filter(item => item.success).length, 6);
  assert.equal(results.filter(item => item.retryAfter === 60).length, 6);
  assert.ok((await instances[0]("other", key)).success);
});

test("rolling window releases only expired slots", async () => {
  let time = 100;
  const reserve = createLimiter(memoryStore(), () => time);
  await reserve(client, key);
  time += 10000;
  for (let i=0;i<5;i++) await reserve(client, key);
  assert.equal((await reserve(client, key)).retryAfter, 50);
  time += 50000;
  assert.ok((await reserve(client, key)).success);
  assert.equal((await reserve(client, key)).retryAfter, 10);
});

test("success resets a counter but never overwrites newer attempts", async () => {
  const reserve = createLimiter(memoryStore());
  for (let i=0;i<5;i++) await reserve(client, key);
  await (await reserve(client, key)).success();
  const earlier = await reserve(client, key);
  for (let i=0;i<5;i++) assert.ok((await reserve(client, key)).success);
  await earlier.success();
  assert.ok((await reserve(client, key)).retryAfter);
});

test("storage errors and malformed records do not allow verification", async () => {
  const unavailable = async () => { throw new Error("Unavailable"); };
  await assert.rejects(createLimiter({read:unavailable})(client,key));
  await assert.rejects(createLimiter({read: async () => null, write:unavailable})(client,key));
  await assert.rejects(createLimiter({read: async () => ({})})(client,key));
});

test("store sees only pseudonymous keys and timestamps", async () => {
  const store = memoryStore();
  const reserve = createLimiter({...store, write: async (...args) => {
    const wire = JSON.stringify(args);
    assert.ok(!wire.includes(client) && !wire.includes(key));
    assert.match(Object.keys(args[1])[0], /^[a-f0-9]{64}$/);
    return store.write(...args);
  }});
  assert.ok((await reserve(client,key)).success);
});
