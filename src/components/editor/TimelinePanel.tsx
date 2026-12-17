import { useState } from "react";
import {
  LinkClipIcon,
  MagnetIcon,
  MicIcon,
  RedoIcon,
  SplitIcon,
  TimelineClipIcon,
  UndoIcon,
} from "@/components/icons/EditorIcons";
import {
  ChevronDownIcon,
  PlusIcon,
  TrashIcon,
} from "@/components/icons/MenuIcons";
import type { TimelineTrack } from "@/types";

interface TimelinePanelProps {
  height: number;
  tracks: TimelineTrack[];
  playheadMs: number;
  selectedClipId: string | null;
  onSelectClip: (clipId: string | null) => void;
  onSeek: (ms: number) => void;
  onAddTrack: () => void;
  onDeleteSelectedClip: () => void;
  onSplitSelectedClip: () => void;
}

const TIMECODES = [
  "00:00:00:00",
  "00:00:01:00",
  "00:00:02:00",
  "00:00:03:00",
  "00:00:04:00",
  "00:00:05:00",
  "00:00:06:00",
  "00:00:07:00",
  "00:00:08:00",
];

export function TimelinePanel({
  height,
  tracks,
  playheadMs,
  selectedClipId,
  onSelectClip,
  onSeek,
  onAddTrack,
  onDeleteSelectedClip,
  onSplitSelectedClip,
}: TimelinePanelProps) {
  const [zoom, setZoom] = useState(50);
  const [magnetEnabled, setMagnetEnabled] = useState(true);
  const [linkEnabled, setLinkEnabled] = useState(true);

  const pxPerSecond = 24 + (zoom / 100) * 96;
  const playheadLeftPx = 48 + (playheadMs / 1000) * pxPerSecond;
  const hasAnyClips = tracks.some((t) => t.clips.length > 0);

  return (
    <section
      style={{ height }}
      className="flex shrink-0 flex-col bg-[#121214]"
    >
      {/* Timeline Toolbar */}
      <div className="flex h-9 shrink-0 items-center justify-between border-b border-[#1e1e22] px-3">
        {/* Left tools */}
        <div className="flex items-center gap-1.5 text-[#9b9ba3]">
          <button
            type="button"
            onClick={onAddTrack}
            title="Añadir pista"
            aria-label="Añadir pista"
            className="flex h-6 w-6 items-center justify-center rounded transition hover:bg-[#222227] hover:text-white"
          >
            <PlusIcon className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            aria-label="Herramienta de selección"
            className="flex h-6 items-center gap-1 rounded px-1.5 text-[#e4e4e7] transition hover:bg-[#222227]"
          >
            <span className="text-[11px]">↖</span>
            <ChevronDownIcon className="h-2.5 w-2.5 text-[#8e8e96]" />
          </button>

          <span className="mx-1 h-3.5 w-px bg-[#25252b]" />

          <button
            type="button"
            aria-label="Deshacer"
            className="flex h-6 w-6 items-center justify-center rounded transition hover:bg-[#222227] hover:text-white"
          >
            <UndoIcon className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            aria-label="Rehacer"
            className="flex h-6 w-6 items-center justify-center rounded transition hover:bg-[#222227] hover:text-white"
          >
            <RedoIcon className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={onSplitSelectedClip}
            disabled={!selectedClipId}
            title="Dividir clip"
            aria-label="Dividir"
            className="flex h-6 w-6 items-center justify-center rounded transition hover:bg-[#222227] hover:text-white disabled:opacity-40"
          >
            <SplitIcon className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={onDeleteSelectedClip}
            disabled={!selectedClipId}
            title="Eliminar clip seleccionado"
            aria-label="Eliminar"
            className="flex h-6 w-6 items-center justify-center rounded transition hover:bg-red-500/20 hover:text-red-400 disabled:opacity-40"
          >
            <TrashIcon className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Right tools */}
        <div className="flex items-center gap-2 text-[#9b9ba3]">
          <button
            type="button"
            aria-label="Grabar voz"
            className="flex h-6 w-6 items-center justify-center rounded transition hover:bg-[#222227] hover:text-white"
          >
            <MicIcon className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMagnetEnabled((prev) => !prev)}
            title="Ajuste magnético"
            aria-label="Ajuste magnético"
            className={`flex h-6 w-6 items-center justify-center rounded transition ${
              magnetEnabled
                ? "bg-[#18292e] text-[#22c6e6]"
                : "text-[#71717a] hover:bg-[#222227] hover:text-white"
            }`}
          >
            <MagnetIcon className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setLinkEnabled((prev) => !prev)}
            title="Vincular clips"
            aria-label="Vincular clips"
            className={`flex h-6 w-6 items-center justify-center rounded transition ${
              linkEnabled
                ? "bg-[#18292e] text-[#22c6e6]"
                : "text-[#71717a] hover:bg-[#222227] hover:text-white"
            }`}
          >
            <LinkClipIcon className="h-3.5 w-3.5" />
          </button>

          <span className="mx-1 h-3.5 w-px bg-[#25252b]" />

          <div className="flex items-center gap-2 text-[12px]">
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(10, z - 10))}
              aria-label="Alejar línea de tiempo"
              className="flex h-5 w-5 items-center justify-center rounded text-[#8e8e96] transition hover:bg-[#222227] hover:text-white"
            >
              −
            </button>
            <input
              type="range"
              min={10}
              max={100}
              value={zoom}
              onChange={(e) => setZoom(Number(e.target.value))}
              aria-label="Zoom de línea de tiempo"
              className="timeline-slider w-24"
            />
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(100, z + 10))}
              aria-label="Acercar línea de tiempo"
              className="flex h-5 w-5 items-center justify-center rounded text-[#8e8e96] transition hover:bg-[#222227] hover:text-white"
            >
              +
            </button>
          </div>
        </div>
      </div>

      {/* Timecode Ruler */}
      <div
        onClick={(e) => {
          const rect = e.currentTarget.getBoundingClientRect();
          const x = Math.max(0, e.clientX - rect.left - 48);
          onSeek(Math.round((x / pxPerSecond) * 1000));
        }}
        className="relative flex h-6 shrink-0 cursor-pointer items-center justify-between border-b border-[#1b1b1f] px-12 font-mono text-[10px] text-[#6b6b73]"
      >
        {TIMECODES.map((tc) => (
          <div key={tc} className="flex items-center gap-1">
            <span className="h-2 w-px bg-[#2e2e35]" />
            <span>{tc}</span>
          </div>
        ))}

        {/* Playhead Cap */}
        <div
          style={{ left: `${playheadLeftPx - 6}px` }}
          className="pointer-events-none absolute top-0.5 flex flex-col items-center"
        >
          <div className="flex h-4 w-3 items-center justify-center rounded-sm bg-white text-[9px] font-bold text-black">
            0
          </div>
        </div>
      </div>

      {/* Track Area */}
      <div className="relative flex min-h-0 flex-1 flex-col justify-center overflow-y-auto px-12 py-2">
        {/* Vertical playhead line */}
        <div
          style={{ left: `${playheadLeftPx}px` }}
          className="pointer-events-none absolute top-0 bottom-0 z-10 w-px bg-white/80"
        />

        {!hasAnyClips ? (
          <div className="flex h-16 w-full items-center gap-2.5 rounded-lg border border-dashed border-[#2c2c33] bg-[#161619]/70 px-4 text-[11px] text-[#7c7c85]">
            <TimelineClipIcon className="h-4 w-4 text-[#6b6b73]" />
            <span>Arrastra el material aquí y empieza a crear</span>
          </div>
        ) : (
          <div className="space-y-2">
            {tracks.map((track) => (
              <div
                key={track.id}
                className="relative flex h-12 items-center rounded-md border border-[#222228] bg-[#16161a] px-2"
              >
                {track.clips.map((clip) => {
                  const isSelected = clip.id === selectedClipId;
                  const widthPx = Math.max(
                    48,
                    (clip.durationMs / 1000) * pxPerSecond,
                  );
                  return (
                    <button
                      key={clip.id}
                      type="button"
                      onClick={() => onSelectClip(clip.id)}
                      style={{ width: `${widthPx}px` }}
                      className={`mr-1 flex h-9 shrink-0 items-center rounded border px-2 text-left text-[11px] transition ${
                        isSelected
                          ? "border-[#22c6e6] bg-[#18343d] text-white"
                          : "border-[#2d323b] bg-[#20242c] text-[#d4d4d8] hover:border-[#3e4652]"
                      }`}
                    >
                      <span className="truncate font-medium">{clip.name}</span>
                    </button>
                  );
                })}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
