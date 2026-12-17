import type { TimelineClip } from "@/types";

interface InspectorPanelProps {
  selectedClip: TimelineClip | null;
}

export function InspectorPanel({ selectedClip }: InspectorPanelProps) {
  return (
    <div className="flex h-full flex-col p-3">
      <h2 className="mb-3 text-xs font-semibold tracking-wider text-zinc-400 uppercase">
        Inspector
      </h2>

      {!selectedClip ? (
        <p className="text-xs text-zinc-500">
          Select a clip on the timeline to edit its properties.
        </p>
      ) : (
        <div className="space-y-3 text-xs">
          <div>
            <span className="text-zinc-500">Clip</span>
            <p className="font-medium text-zinc-200">{selectedClip.name}</p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <span className="text-zinc-500">Duration</span>
              <p className="font-mono text-zinc-200">
                {(selectedClip.durationMs / 1000).toFixed(2)}s
              </p>
            </div>
            <div>
              <span className="text-zinc-500">Speed</span>
              <p className="font-mono text-zinc-200">{selectedClip.speed}x</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
