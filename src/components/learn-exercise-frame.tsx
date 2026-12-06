"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "./tab-theme";
import {
  EXERCISE_HEIGHT_REQUEST,
  parseExerciseHeight,
} from "@/lib/exercise-height";

/** The exercise page posts its own height; the frame follows it so there is
 *  no empty space under short exercises (the frame stays sandboxed, so the
 *  parent cannot measure the content itself). */
export function LearnExerciseFrame({
  src,
  title,
}: {
  src: string;
  title: string;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const { resolvedTheme } = useTheme();
  const [height, setHeight] = useState<number | null>(null);

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      if (event.source !== frame.current?.contentWindow) return;
      const next = parseExerciseHeight(event.data);
      if (next !== null) setHeight(next);
    }
    window.addEventListener("message", onMessage);
    // A small exercise can finish loading before this listener exists, so ask
    // for its height now; one that loads later announces itself on its own.
    frame.current?.contentWindow?.postMessage(
      { type: EXERCISE_HEIGHT_REQUEST },
      "*",
    );
    return () => window.removeEventListener("message", onMessage);
  }, []);

  useEffect(() => {
    if (resolvedTheme) {
      frame.current?.contentWindow?.postMessage(
        { type: "learn-exercise-theme", theme: resolvedTheme },
        "*",
      );
    }
  }, [resolvedTheme]);

  return (
    <iframe
      ref={frame}
      src={src}
      title={title}
      onLoad={() => {
        const theme = resolvedTheme ?? (document.documentElement.classList.contains("dark") ? "dark" : "light");
        frame.current?.contentWindow?.postMessage(
          { type: "learn-exercise-theme", theme },
          "*",
        );
      }}
      loading="lazy"
      sandbox="allow-scripts"
      style={height === null ? undefined : { height }}
    />
  );
}
