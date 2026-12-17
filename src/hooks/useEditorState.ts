import { useCallback, useEffect, useState } from "react";
import { tauriCommands, type FfmpegStatus } from "@/services/tauri/commands";
import type { EditorProject, TimelineClip } from "@/types";

export function useEditorState() {
  const [project, setProject] = useState<EditorProject | null>(null);
  const [ffmpegStatus, setFfmpegStatus] = useState<FfmpegStatus | null>(null);
  const [selectedClipId, setSelectedClipId] = useState<string | null>(null);
  const [playheadMs, setPlayheadMs] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    let active = true;

    async function init() {
      try {
        const [status, existing] = await Promise.all([
          tauriCommands.checkFfmpeg(),
          tauriCommands.getProject(),
        ]);
        if (!active) return;
        setFfmpegStatus(status);
        if (existing) {
          setProject(existing);
        } else {
          const created = await tauriCommands.createProject("Untitled Project");
          if (active) setProject(created);
        }
      } catch {
        // Running outside Tauri webview (e.g., plain Vite browser preview)
      }
    }

    init();
    return () => {
      active = false;
    };
  }, []);

  const selectedClip: TimelineClip | null =
    project?.tracks
      .flatMap((t) => t.clips)
      .find((c) => c.id === selectedClipId) ?? null;

  const togglePlayback = useCallback(() => {
    setIsPlaying((prev) => !prev);
  }, []);

  const importMedia = useCallback(async (path: string) => {
    const asset = await tauriCommands.importMedia(path);
    setProject((prev) =>
      prev ? { ...prev, assets: [...prev.assets, asset] } : prev,
    );
    return asset;
  }, []);

  return {
    project,
    ffmpegStatus,
    selectedClip,
    selectedClipId,
    setSelectedClipId,
    playheadMs,
    setPlayheadMs,
    isPlaying,
    togglePlayback,
    importMedia,
  };
}
