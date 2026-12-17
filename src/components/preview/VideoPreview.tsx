import { Play, Pause, SkipBack, SkipForward } from "lucide-react";

interface VideoPreviewProps {
  playheadMs: number;
  isPlaying: boolean;
  onTogglePlayback: () => void;
  onSeek: (ms: number) => void;
}

function formatTimecode(ms: number): string {
  const totalSeconds = Math.floor(ms / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const frames = Math.floor((ms % 1000) / (1000 / 30));
  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}:${String(frames).padStart(2, "0")}`;
}

export function VideoPreview({
  playheadMs,
  isPlaying,
  onTogglePlayback,
  onSeek,
}: VideoPreviewProps) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex flex-1 items-center justify-center p-4">
        <div className="flex aspect-video w-full max-w-3xl items-center justify-center rounded-lg border border-zinc-800 bg-black shadow-2xl">
          <span className="text-xs tracking-wide text-zinc-600 uppercase">
            Preview Canvas (1920x1080)
          </span>
        </div>
      </div>

      <div className="flex h-11 shrink-0 items-center justify-center gap-4 border-t border-zinc-800/80 bg-zinc-900/40 px-4">
        <span className="font-mono text-xs text-zinc-400">
          {formatTimecode(playheadMs)}
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => onSeek(Math.max(0, playheadMs - 1000))}
            className="rounded p-1.5 text-zinc-400 transition hover:bg-zinc-800 hover:text-zinc-100"
            aria-label="Step backward"
          >
            <SkipBack className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={onTogglePlayback}
            className="flex h-8 w-8 items-center justify-center rounded-full bg-indigo-600 text-white transition hover:bg-indigo-500"
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" />
            ) : (
              <Play className="h-4 w-4 translate-x-0.5" />
            )}
          </button>

          <button
            type="button"
            onClick={() => onSeek(playheadMs + 1000)}
            className="rounded p-1.5 text-zinc-400 transition hover:bg-zinc-800 hover:text-zinc-100"
            aria-label="Step forward"
          >
            <SkipForward className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
