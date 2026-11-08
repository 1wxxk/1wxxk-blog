"use client";
import { Pause, Play, RotateCcw, StepForward } from "lucide-react";
import { usePlayback } from "./use-playback";
export function Playback({
  state,
  total,
}: {
  state: ReturnType<typeof usePlayback>;
  total: number;
}) {
  return (
    <div className="playback">
      <button className="button primary small-button" onClick={state.toggle}>
        {state.playing ? <Pause size={13} /> : <Play size={13} />}{" "}
        {state.playing
          ? "일시정지"
          : state.cursor >= total
            ? "다시 재생"
            : "자동 재생"}
      </button>
      <button
        className="button small-button"
        onClick={state.next}
        disabled={state.cursor >= total}
      >
        <StepForward size={14} />
        다음 단계
      </button>
      <button
        className="icon-button"
        aria-label="처음으로 초기화"
        onClick={state.reset}
      >
        <RotateCcw size={15} />
      </button>
      <span className="progress-label" role="status">
        {state.cursor} / {total} steps
      </span>
    </div>
  );
}
