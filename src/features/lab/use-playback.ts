"use client";
import { useEffect, useState } from "react";
export function usePlayback(total: number) {
  const [cursor, setCursor] = useState(0);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!playing || cursor >= total) return;
    const timer = setTimeout(() => {
      setCursor((c) => c + 1);
      if (cursor + 1 >= total) setPlaying(false);
    }, 650);
    return () => clearTimeout(timer);
  }, [playing, cursor, total]);
  return {
    cursor,
    playing,
    toggle: () => {
      if (cursor >= total) setCursor(0);
      setPlaying((p) => !p);
    },
    next: () => {
      setPlaying(false);
      setCursor((c) => Math.min(total, c + 1));
    },
    reset: () => {
      setPlaying(false);
      setCursor(0);
    },
    select: (step: number) => {
      setPlaying(false);
      setCursor(Math.max(0, Math.min(total, step)));
    },
  };
}
