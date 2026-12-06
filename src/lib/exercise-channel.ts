import {
  EXERCISE_HEIGHT_REQUEST,
  parseExerciseHeight,
} from "./exercise-height";

type Theme = "light" | "dark";

/** Accept only a dedicated channel from the exact sandboxed iframe. */
export function createExerciseChannel(
  getSource: () => Window | null | undefined,
  fallbackTheme: () => Theme,
  onHeight: (height: number) => void,
) {
  let port: MessagePort | null = null;
  let theme: Theme | null | undefined;

  function setTheme(next: Theme | null | undefined) {
    theme = next;
    if (next) port?.postMessage({ type: "learn-exercise-theme", theme: next });
  }

  function close() {
    port?.close();
    port = null;
  }

  function receive(event: MessageEvent) {
    const source = getSource();
    // allow-scripts without allow-same-origin has an opaque origin.
    if (!source || event.origin !== "null" || event.source !== source) return;
    if (
      event.data?.type !== "learn-exercise-connect" ||
      event.ports.length !== 1
    )
      return;
    close();
    const connection = event.ports[0];
    port = connection;
    connection.onmessage = (message) => {
      if (port !== connection) return;
      const height = parseExerciseHeight(message.data);
      if (height !== null) onHeight(height);
    };
    connection.postMessage({
      type: "learn-exercise-theme",
      theme: theme ?? fallbackTheme(),
    });
    connection.postMessage({ type: EXERCISE_HEIGHT_REQUEST });
  }

  return { receive, setTheme, close };
}
