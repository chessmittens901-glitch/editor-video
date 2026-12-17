import { FolderPlus, Film, Music, Image as ImageIcon } from "lucide-react";
import type { MediaAsset } from "@/types";

interface MediaPoolProps {
  assets: MediaAsset[];
  onImportClick: () => void;
}

export function MediaPool({ assets, onImportClick }: MediaPoolProps) {
  return (
    <div className="flex h-full flex-col p-3">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-xs font-semibold tracking-wider text-zinc-400 uppercase">
          Media Pool
        </h2>
        <button
          type="button"
          onClick={onImportClick}
          className="inline-flex items-center gap-1 rounded bg-zinc-800 px-2 py-1 text-xs text-zinc-200 transition hover:bg-zinc-700"
        >
          <FolderPlus className="h-3.5 w-3.5" />
          Import
        </button>
      </div>

      {assets.length === 0 ? (
        <div className="flex flex-1 flex-col items-center justify-center rounded-lg border border-dashed border-zinc-800 p-4 text-center">
          <Film className="mb-2 h-6 w-6 text-zinc-600" />
          <p className="text-xs text-zinc-400">No media imported yet</p>
          <p className="mt-1 text-[11px] text-zinc-600">
            Import video, audio, or image assets
          </p>
        </div>
      ) : (
        <ul className="space-y-1.5">
          {assets.map((asset) => (
            <li
              key={asset.id}
              className="flex items-center gap-2.5 rounded-md border border-zinc-800/80 bg-zinc-900 p-2 text-xs"
            >
              {asset.kind === "video" && (
                <Film className="h-4 w-4 shrink-0 text-indigo-400" />
              )}
              {asset.kind === "audio" && (
                <Music className="h-4 w-4 shrink-0 text-emerald-400" />
              )}
              {asset.kind === "image" && (
                <ImageIcon className="h-4 w-4 shrink-0 text-amber-400" />
              )}
              <div className="min-w-0 flex-1">
                <p className="truncate font-medium text-zinc-200">
                  {asset.name}
                </p>
                <p className="text-[11px] text-zinc-500">
                  {(asset.durationMs / 1000).toFixed(1)}s
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
