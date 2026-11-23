/** Message an exercise iframe posts to the article so the frame can fit it. */
export const EXERCISE_HEIGHT_MESSAGE = "learn-exercise-height";

/** Posted by the article after hydration. A small exercise can finish loading
 *  before React attaches its listener, so the exercise must answer on request
 *  instead of only announcing its height once. */
export const EXERCISE_HEIGHT_REQUEST = "learn-exercise-request-height";

const MIN_HEIGHT = 160;
const MAX_HEIGHT = 4000;

/** Returns a safe iframe height in px, or null when the message is not ours. */
export function parseExerciseHeight(data: unknown): number | null {
  if (typeof data !== "object" || data === null) return null;
  const { type, height } = data as { type?: unknown; height?: unknown };
  if (type !== EXERCISE_HEIGHT_MESSAGE) return null;
  if (typeof height !== "number" || !Number.isFinite(height)) return null;
  return Math.min(MAX_HEIGHT, Math.max(MIN_HEIGHT, Math.ceil(height)));
}
