import { useState } from "react";
import {
  CropFocusIcon,
  FullscreenIcon,
  HamburgerIcon,
  PlayTriangleIcon,
} from "@/components/icons/EditorIcons";
import { ChevronDownIcon, GridViewIcon } from "@/components/icons/MenuIcons";

interface PlayerPanelProps {
  playheadMs: number;
  totalDurationMs: number;
  fps: number;
  isPlaying: boolean;
  onTogglePlay: () => void;
}

const ASPECT_RATIOS = ["Original", "16:9", "9:16", "1:1", "4:3"] as const;

function formatTimecode(ms: number, fps: number): string {
  const safeFps = fps > 0 ? fps : 30;
  const totalSeconds = Math.floor(ms / 1000);
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const frames = Math.floor(((ms % 1000) / 1000) * safeFps);
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}:${String(frames).padStart(2, "0")}`;
}

export function PlayerPanel({
  playheadMs,
  totalDurationMs,
  fps,
  isPlaying,
  onTogglePlay,
}: PlayerPanelProps) {
  const [ratioIndex, setRatioIndex] = useState(0);
  const [fitMode, setFitMode] = useState<"Completa" | "Ajustada">("Completa");
  const [showGrid, setShowGrid] = useState(false);
  const [expanded, setExpanded] = useState(false);

  const currentRatio = ASPECT_RATIOS[ratioIndex];
  const aspectClass =
    currentRatio === "9:16"
      ? "aspect-[9/16] max-h-full"
      : currentRatio === "1:1"
        ? "aspect-square max-h-full"
        : currentRatio === "4:3"
          ? "aspect-[4/3] w-full max-w-[460px]"
          : "aspect-video w-full max-w-[540px]";

  return (
    <section className="flex min-w-0 flex-1 flex-col bg-[#131316]">
      {/* Header */}
      <div className="flex h-9 shrink-0 items-center justify-between border-b border-[#1c1c20] px-3">
        <span className="text-[11px] text-[#a1a1aa]">
          Reproductor-Línea de tiempo 01
        </span>
        <button
          type="button"
          onClick={() => setShowGrid((prev) => !prev)}
          aria-label="Opciones del reproductor"
          className="flex h-6 w-6 items-center justify-center rounded text-[#8e8e96] transition hover:bg-[#1f1f24] hover:text-white"
        >
          <HamburgerIcon className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Preview Canvas */}
      <div className="flex min-h-0 flex-1 items-center justify-center p-4">
        <div
          className={`relative flex items-center justify-center border border-[#2a2a30] bg-[#141417] transition-all ${
            expanded ? "h-full w-full" : aspectClass
          }`}
        >
          {showGrid && (
            <div className="pointer-events-none absolute inset-0 grid grid-cols-3 grid-rows-3">
              <div className="border-r border-b border-white/10" />
              <div className="border-r border-b border-white/10" />
              <div className="border-b border-white/10" />
              <div className="border-r border-b border-white/10" />
              <div className="border-r border-b border-white/10" />
              <div className="border-b border-white/10" />
              <div className="border-r border-white/10" />
              <div className="border-r border-white/10" />
              <div />
            </div>
          )}
        </div>
      </div>

      {/* Transport Bar */}
      <div className="flex h-9 shrink-0 items-center justify-between border-t border-[#1c1c20] px-3">
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span>
            <span className="text-[#22c6e6]">
              {formatTimecode(playheadMs, fps)}
            </span>{" "}
            <span className="text-[#6b6b73]">
              / {formatTimecode(totalDurationMs, fps)}
            </span>
          </span>
          <button
            type="button"
            onClick={() => setShowGrid((prev) => !prev)}
            aria-label="Mostrar cuadrícula"
            className={`transition ${
              showGrid ? "text-[#22c6e6]" : "text-[#71717a] hover:text-white"
            }`}
          >
            <GridViewIcon className="h-3.5 w-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? "Pausar" : "Reproducir"}
          className={`flex h-7 w-7 items-center justify-center rounded transition hover:bg-[#232328] ${
            isPlaying ? "text-[#22c6e6]" : "text-white"
          }`}
        >
          {isPlaying ? (
            <span className="flex gap-0.5">
              <span className="h-3 w-1 rounded-xs bg-current" />
              <span className="h-3 w-1 rounded-xs bg-current" />
            </span>
          ) : (
            <PlayTriangleIcon className="h-3.5 w-3.5" />
          )}
        </button>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() =>
              setFitMode((prev) =>
                prev === "Completa" ? "Ajustada" : "Completa",
              )
            }
            className="rounded bg-[#1f1f24] px-2 py-0.5 text-[11px] text-[#d4d4d8] transition hover:bg-[#28282f]"
          >
            {fitMode}
          </button>

          <button
            type="button"
            onClick={() => setShowGrid((prev) => !prev)}
            aria-label="Guías de encuadre"
            className="flex h-6 w-6 items-center justify-center rounded text-[#9b9ba3] transition hover:bg-[#232328] hover:text-white"
          >
            <CropFocusIcon className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() =>
              setRatioIndex((prev) => (prev + 1) % ASPECT_RATIOS.length)
            }
            className="flex items-center gap-1 rounded bg-[#1f1f24] px-2 py-0.5 text-[11px] text-[#d4d4d8] transition hover:bg-[#28282f]"
          >
            <span>{currentRatio === "Original" ? "Relación" : currentRatio}</span>
            <ChevronDownIcon className="h-2.5 w-2.5 text-[#8e8e96]" />
          </button>

          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-label="Expandir lienzo"
            className={`flex h-6 w-6 items-center justify-center rounded transition hover:bg-[#232328] ${
              expanded ? "text-[#22c6e6]" : "text-[#9b9ba3] hover:text-white"
            }`}
          >
            <FullscreenIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
