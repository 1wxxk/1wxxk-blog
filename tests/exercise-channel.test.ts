import { test } from "node:test";
import assert from "node:assert/strict";
import { createExerciseChannel } from "../src/lib/exercise-channel";
import {
  EXERCISE_HEIGHT_MESSAGE,
  EXERCISE_HEIGHT_REQUEST,
} from "../src/lib/exercise-height";

class Port {
  sent: unknown[] = [];
  closed = false;
  onmessage: ((message: { data: unknown }) => void) | null = null;
  postMessage(data: unknown) {
    this.sent.push(data);
  }
  close() {
    this.closed = true;
  }
  deliver(data: unknown) {
    this.onmessage?.({ data });
  }
}

function message(
  source: Window | null,
  ports: Port[],
  origin = "null",
  data: unknown = { type: "learn-exercise-connect" },
) {
  return { source, ports, origin, data } as unknown as MessageEvent;
}

test("exercise channel rejects unknown windows, origins, malformed messages and extra ports", () => {
  const source = {} as Window;
  const port = new Port();
  let activeSource: Window | null = source;
  const channel = createExerciseChannel(
    () => activeSource,
    () => "light",
    () => assert.fail("unexpected height"),
  );
  channel.receive(message({} as Window, [port]));
  channel.receive(message(source, [port], "https://example.com"));
  channel.receive(message(source, [port], "null", null));
  channel.receive(message(source, [port], "null", { type: "other" }));
  channel.receive(message(source, []));
  channel.receive(message(source, [port, new Port()]));
  activeSource = null;
  channel.receive(message(null, [port]));
  assert.deepEqual(port.sent, []);
  assert.equal(port.onmessage, null);
  assert.equal(port.closed, false);
  channel.close();
});

test("exercise channel synchronizes theme, validates heights and discards stale ports", () => {
  const source = {} as Window;
  const heights: number[] = [];
  const channel = createExerciseChannel(
    () => source,
    () => "dark",
    (height) => heights.push(height),
  );
  const first = new Port();
  channel.receive(message(source, [first]));
  assert.deepEqual(first.sent, [
    { type: "learn-exercise-theme", theme: "dark" },
    { type: EXERCISE_HEIGHT_REQUEST },
  ]);
  first.deliver({ type: EXERCISE_HEIGHT_MESSAGE, height: 10 });
  first.deliver({ type: EXERCISE_HEIGHT_MESSAGE, height: 400.2 });
  first.deliver({ type: EXERCISE_HEIGHT_MESSAGE, height: "400" });
  first.deliver({ type: "other", height: 500 });
  assert.deepEqual(heights, [160, 401]);
  channel.setTheme("light");
  assert.deepEqual(first.sent.at(-1), {
    type: "learn-exercise-theme",
    theme: "light",
  });
  channel.setTheme(null);
  assert.equal(first.sent.length, 3);
  channel.setTheme("light");
  const second = new Port();
  channel.receive(message(source, [second]));
  assert.equal(first.closed, true);
  assert.deepEqual(second.sent, [
    { type: "learn-exercise-theme", theme: "light" },
    { type: EXERCISE_HEIGHT_REQUEST },
  ]);
  first.deliver({ type: EXERCISE_HEIGHT_MESSAGE, height: 1000 });
  second.deliver({ type: EXERCISE_HEIGHT_MESSAGE, height: 99999 });
  assert.deepEqual(heights, [160, 401, 4000]);
  channel.close();
  assert.equal(second.closed, true);
  second.deliver({ type: EXERCISE_HEIGHT_MESSAGE, height: 999 });
  assert.deepEqual(heights, [160, 401, 4000]);
  channel.setTheme("dark");
  const third = new Port();
  channel.receive(message(source, [third]));
  assert.deepEqual(third.sent[0], {
    type: "learn-exercise-theme",
    theme: "dark",
  });
  channel.close();
});
