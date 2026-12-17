import type { TimelineTrack } from "@/types";

interface TimelineProps {
  tracks: TimelineTrack[];
  selectedClipId: string | null;
  onSelectClip: (clipId: string) => void;
}

export function Timeline({
  tracks,
  selectedClipId,
  onSelectClip,
}: TimelineProps) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-8 shrink-0 items-center justify-between border-b border-zinc-800 px-3">
        <span className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
          Timeline
        </span>
        <span className="text-[11px] text-zinc-500">30 fps</span>
      </div>

      <div className="flex-1 overflow-y-auto divide-y divide-zinc-800/70">
        {tracks.map((track) => (
          <div key={track.id} className="flex h-16 items-stretch">
            <div className="flex w-36 shrink-0 items-center justify-between border-r border-zinc-800 bg-zinc-900 px-3">
              <span className="truncate text-xs font-medium text-zinc-300">
                {track.name}
              </span>
              <span className="rounded bg-zinc-800 px-1.5 py-0.5 text-[10px] text-zinc-400 uppercase">
                {track.kind === "video" ? "V" : "A"}
              </span>
            </div>
            <div className="relative flex flex-1 items-center gap-1 overflow-x-auto bg-zinc-950/60 px-2">
              {track.clips.map((clip) => {
                const isSelected = clip.id === selectedClipId;
                return (
                  <button
                    key={clip.id}
                    type="button"
                    onClick={() => onSelectClip(clip.id)}
                    className={`h-11 rounded border px-2.5 text-left text-xs transition ${
                      isSelected
                        ? "border-indigo-400 bg-indigo-600/30 text-white"
                        : "border-zinc-700 bg-zinc-800/80 text-zinc-300 hover:border-zinc-600"
                    }`}
                  >
                    <span className="block truncate font-medium">
                      {clip.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
