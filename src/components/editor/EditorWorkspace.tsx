import { useEffect, useState } from "react";
import { ResizeHandle } from "@/components/common/ResizeHandle";
import { DetailsPanel } from "@/components/editor/DetailsPanel";
import { EditorTopBar } from "@/components/editor/EditorTopBar";
import { MediaResourcePanel } from "@/components/editor/MediaResourcePanel";
import { PlayerPanel } from "@/components/editor/PlayerPanel";
import { TimelinePanel } from "@/components/editor/TimelinePanel";
import type { EditorProject, MediaAsset, TimelineClip } from "@/types";

interface EditorWorkspaceProps {
  project: EditorProject;
  onBackHome: () => void;
  onUpdateProject: (updated: EditorProject) => void;
  onImportMedia: () => void;
  onExportProject: () => void;
}

const clamp = (val: number, min: number, max: number) =>
  Math.min(max, Math.max(min, val));

export function EditorWorkspace({
  project,
  onBackHome,
  onUpdateProject,
  onImportMedia,
  onExportProject,
}: EditorWorkspaceProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [playheadMs, setPlayheadMs] = useState(0);
  const [selectedClipId, setSelectedClipId] = useState<string | null>(null);

  const [leftWidth, setLeftWidth] = useState(340);
  const [rightWidth, setRightWidth] = useState(300);
  const [timelineHeight, setTimelineHeight] = useState(245);

  const totalDurationMs = project.tracks.reduce((maxTrack, track) => {
    const trackEnd = track.clips.reduce(
      (sum, clip) => Math.max(sum, clip.startMs + clip.durationMs),
      0,
    );
    return Math.max(maxTrack, trackEnd);
  }, 0);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setPlayheadMs((prev) => {
        const next = prev + 33;
        if (totalDurationMs > 0 && next >= totalDurationMs) {
          setIsPlaying(false);
          return 0;
        }
        return next;
      });
    }, 33);
    return () => window.clearInterval(interval);
  }, [isPlaying, totalDurationMs]);

  const handleAddTrack = () => {
    const nextTrack = {
      id: crypto.randomUUID(),
      name: `Video ${project.tracks.length + 1}`,
      kind: "video" as const,
      muted: false,
      locked: false,
      clips: [],
    };
    onUpdateProject({
      ...project,
      tracks: [...project.tracks, nextTrack],
    });
  };

  const handleAddAssetToTimeline = (asset: MediaAsset) => {
    const baseTracks =
      project.tracks.length > 0
        ? project.tracks
        : [
            {
              id: crypto.randomUUID(),
              name: "Video 1",
              kind: "video" as const,
              muted: false,
              locked: false,
              clips: [],
            },
          ];

    const targetTrack = baseTracks[0];
    const startMs = targetTrack.clips.reduce(
      (acc, c) => acc + c.durationMs,
      0,
    );
    const duration = asset.durationMs > 0 ? asset.durationMs : 5000;
    const newClip: TimelineClip = {
      id: crypto.randomUUID(),
      assetId: asset.id,
      trackId: targetTrack.id,
      name: asset.name,
      startMs,
      durationMs: duration,
      inPointMs: 0,
      outPointMs: duration,
      volume: 1,
      speed: 1,
    };

    onUpdateProject({
      ...project,
      tracks: baseTracks.map((t, idx) =>
        idx === 0 ? { ...t, clips: [...t.clips, newClip] } : t,
      ),
    });
    setSelectedClipId(newClip.id);
  };

  const handleDeleteSelectedClip = () => {
    if (!selectedClipId) return;
    onUpdateProject({
      ...project,
      tracks: project.tracks.map((t) => ({
        ...t,
        clips: t.clips.filter((c) => c.id !== selectedClipId),
      })),
    });
    setSelectedClipId(null);
  };

  const handleSplitSelectedClip = () => {
    if (!selectedClipId) return;
    onUpdateProject({
      ...project,
      tracks: project.tracks.map((t) => {
        const idx = t.clips.findIndex((c) => c.id === selectedClipId);
        if (idx === -1) return t;
        const clip = t.clips[idx];
        if (clip.durationMs < 1000) return t;
        const half = Math.floor(clip.durationMs / 2);
        const first: TimelineClip = {
          ...clip,
          durationMs: half,
          outPointMs: clip.inPointMs + half,
        };
        const second: TimelineClip = {
          ...clip,
          id: crypto.randomUUID(),
          startMs: clip.startMs + half,
          durationMs: clip.durationMs - half,
          inPointMs: clip.inPointMs + half,
        };
        const nextClips = [...t.clips];
        nextClips.splice(idx, 1, first, second);
        return { ...t, clips: nextClips };
      }),
    });
  };

  return (
    <div className="flex h-screen w-screen select-none flex-col overflow-hidden bg-[#111113] text-white">
      <EditorTopBar
        projectName={project.name}
        onBackHome={onBackHome}
        onExport={onExportProject}
      />

      <div className="flex min-h-0 flex-1">
        <MediaResourcePanel
          width={leftWidth}
          assets={project.assets}
          onImport={onImportMedia}
          onAddAssetToTimeline={handleAddAssetToTimeline}
        />

        <ResizeHandle
          direction="vertical"
          onResize={(delta) =>
            setLeftWidth((w) => clamp(w + delta, 250, 540))
          }
        />

        <PlayerPanel
          playheadMs={playheadMs}
          totalDurationMs={totalDurationMs}
          fps={project.settings.fps}
          isPlaying={isPlaying}
          onTogglePlay={() => setIsPlaying((prev) => !prev)}
        />

        <ResizeHandle
          direction="vertical"
          onResize={(delta) =>
            setRightWidth((w) => clamp(w - delta, 230, 460))
          }
        />

        <DetailsPanel
          width={rightWidth}
          project={project}
          onUpdateProject={onUpdateProject}
        />
      </div>

      <ResizeHandle
        direction="horizontal"
        onResize={(delta) =>
          setTimelineHeight((h) => clamp(h - delta, 160, 440))
        }
      />

      <TimelinePanel
        height={timelineHeight}
        tracks={project.tracks}
        playheadMs={playheadMs}
        selectedClipId={selectedClipId}
        onSelectClip={setSelectedClipId}
        onSeek={setPlayheadMs}
        onAddTrack={handleAddTrack}
        onDeleteSelectedClip={handleDeleteSelectedClip}
        onSplitSelectedClip={handleSplitSelectedClip}
      />
    </div>
  );
}
