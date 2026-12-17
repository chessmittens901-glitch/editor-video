import { Film, Download, CheckCircle2, AlertTriangle } from "lucide-react";
import type { FfmpegStatus } from "@/services/tauri/commands";

interface TopBarProps {
  projectName: string;
  ffmpegStatus: FfmpegStatus | null;
  onExportClick: () => void;
}

export function TopBar({
  projectName,
  ffmpegStatus,
  onExportClick,
}: TopBarProps) {
  return (
    <header className="flex h-12 shrink-0 items-center justify-between border-b border-zinc-800 bg-zinc-900 px-4">
      <div className="flex items-center gap-3">
        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-indigo-600 text-white">
          <Film className="h-4 w-4" />
        </div>
        <span className="text-sm font-semibold tracking-tight text-zinc-100">
          {projectName}
        </span>
      </div>

      <div className="flex items-center gap-3">
        {ffmpegStatus && (
          <div className="flex items-center gap-1.5 rounded-full border border-zinc-800 bg-zinc-950 px-2.5 py-1 text-xs text-zinc-400">
            {ffmpegStatus.available ? (
              <>
                <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                <span>FFmpeg ready</span>
              </>
            ) : (
              <>
                <AlertTriangle className="h-3.5 w-3.5 text-amber-400" />
                <span>FFmpeg not found</span>
              </>
            )}
          </div>
        )}

        <button
          type="button"
          onClick={onExportClick}
          className="inline-flex items-center gap-1.5 rounded-md bg-indigo-600 px-3 py-1.5 text-xs font-medium text-white transition hover:bg-indigo-500"
        >
          <Download className="h-3.5 w-3.5" />
          Export
        </button>
      </div>
    </header>
  );
}
