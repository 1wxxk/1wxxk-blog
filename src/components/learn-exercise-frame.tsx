"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "./tab-theme";
import {
  EXERCISE_HEIGHT_REQUEST,
  parseExerciseHeight,
} from "@/lib/exercise-height";

export function LearnExerciseFrame({
  src,
  title,
}: {
  src: string;
  title: string;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const port = useRef<MessagePort | null>(null);
  const { resolvedTheme } = useTheme();
  const theme = useRef(resolvedTheme);
  const [height, setHeight] = useState<number | null>(null);

  useEffect(() => {
    theme.current = resolvedTheme;
    if (resolvedTheme) {
      port.current?.postMessage({
        type: "learn-exercise-theme",
        theme: resolvedTheme,
      });
    }
  }, [resolvedTheme]);

  useEffect(() => {
    function onMessage(event: MessageEvent) {
      // Sandboxed frames intentionally have an opaque origin. Only the
      // exact iframe window may transfer a dedicated communication port.
      if (
        event.origin !== "null" ||
        event.source !== frame.current?.contentWindow
      )
        return;
      if (
        event.data?.type !== "learn-exercise-connect" ||
        event.ports.length !== 1
      )
        return;
      port.current?.close();
      const channel = event.ports[0];
      port.current = channel;
      channel.onmessage = (message) => {
        const next = parseExerciseHeight(message.data);
        if (next !== null) setHeight(next);
      };
      const currentTheme =
        theme.current ??
        (document.documentElement.classList.contains("dark")
          ? "dark"
          : "light");
      channel.postMessage({
        type: "learn-exercise-theme",
        theme: currentTheme,
      });
      channel.postMessage({ type: EXERCISE_HEIGHT_REQUEST });
    }
    window.addEventListener("message", onMessage);
    return () => {
      window.removeEventListener("message", onMessage);
      port.current?.close();
      port.current = null;
    };
  }, [src]);

  return (
    <iframe
      ref={frame}
      src={src}
      title={title}
      loading="lazy"
      sandbox="allow-scripts"
      style={height === null ? undefined : { height }}
    />
  );
}
