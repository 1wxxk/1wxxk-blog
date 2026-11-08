import { test } from "node:test";
import assert from "node:assert/strict";
import {
  querySimulation,
  stockSimulation,
  boundedInteger,
} from "../src/features/lab/simulations";

test("lazy loading emits one root query plus one query per entity", () => {
  const r = querySimulation(10, "lazy");
  assert.equal(r.queries.length, 11);
  assert.match(r.queries[0].sql, /select.*album/i);
  assert.equal(r.queries[10].entity, 10);
});
test("fetch join and batch have distinct query counts, including empty roots", () => {
  assert.equal(querySimulation(24, "fetch").queries.length, 1);
  assert.equal(querySimulation(24, "batch", 10).queries.length, 4);
  assert.equal(querySimulation(0, "lazy").queries.length, 1);
  assert.equal(querySimulation(0, "batch").queries.length, 1);
});
test("integer validation rejects NaN, infinity and fractional or out-of-range input", () => {
  for (const n of [NaN, Infinity, -1, 1.5, 101])
    assert.throws(() => boundedInteger(n, 0, 100));
  assert.equal(boundedInteger(0, 0, 100), 0);
});
test("unlocked simultaneous stale reads oversell stock and lose counter updates", () => {
  const r = stockSimulation(1, 8, "none", "overlap");
  assert.equal(r.success, 8);
  assert.equal(r.rejected, 0);
  assert.equal(r.finalStock, 0);
  assert.equal(r.oversold, 7);
  assert.equal(r.events.filter((e) => e.kind === "read").length, 8);
});
test("row locking rereads committed stock and rejects seven requests", () => {
  const r = stockSimulation(1, 8, "pessimistic", "overlap");
  assert.equal(r.success, 1);
  assert.equal(r.rejected, 7);
  assert.equal(r.oversold, 0);
  assert.equal(r.finalStock, 0);
  assert.equal(r.events[0].kind, "lock");
  assert.ok(r.events.some((e) => e.kind === "wait"));
});
test("sequential unlocked scheduling is safe; zero stock never succeeds", () => {
  assert.equal(stockSimulation(1, 8, "none", "serial").success, 1);
  for (const mode of ["none", "pessimistic"] as const) {
    const r = stockSimulation(0, 5, mode, "overlap");
    assert.equal(r.success, 0);
    assert.equal(r.rejected, 5);
  }
});
test("locked inventory invariant across a range of requests and stock", () => {
  for (let s = 0; s <= 20; s++)
    for (let n = 1; n <= 20; n++) {
      const r = stockSimulation(s, n, "pessimistic", "overlap");
      assert.equal(r.success, Math.min(s, n));
      assert.equal(r.finalStock + r.success, s);
      assert.equal(r.success + r.rejected, n);
    }
});
