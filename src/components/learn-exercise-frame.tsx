"use client";

import { useEffect, useRef, useState } from "react";
import { useTheme } from "./tab-theme";
import { createExerciseChannel } from "@/lib/exercise-channel";

export function LearnExerciseFrame({
  src,
  title,
}: {
  src: string;
  title: string;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const channel = useRef<ReturnType<typeof createExerciseChannel> | null>(null);
  const { resolvedTheme } = useTheme();
  const [height, setHeight] = useState<number | null>(null);

  useEffect(() => {
    const connection = createExerciseChannel(
      () => frame.current?.contentWindow,
      () =>
        document.documentElement.classList.contains("dark") ? "dark" : "light",
      setHeight,
    );
    channel.current = connection;
    window.addEventListener("message", connection.receive);
    return () => {
      window.removeEventListener("message", connection.receive);
      connection.close();
      channel.current = null;
    };
  }, [src]);

  useEffect(() => {
    channel.current?.setTheme(resolvedTheme);
  }, [src, resolvedTheme]);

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
