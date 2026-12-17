import { open, save } from "@tauri-apps/plugin-dialog";
import { EditorLayout } from "@/components/layout/EditorLayout";
import { TopBar } from "@/components/layout/TopBar";
import { MediaPool } from "@/components/media/MediaPool";
import { VideoPreview } from "@/components/preview/VideoPreview";
import { Timeline } from "@/components/timeline/Timeline";
import { InspectorPanel } from "@/components/inspector/InspectorPanel";
import { useEditorState } from "@/hooks/useEditorState";
import { tauriCommands } from "@/services/tauri/commands";

export function App() {
  const {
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
  } = useEditorState();

  const handleImport = async () => {
    const selected = await open({
      multiple: false,
      filters: [
        {
          name: "Media",
          extensions: ["mp4", "mov", "mkv", "webm", "mp3", "wav", "png", "jpg"],
        },
      ],
    });
    if (typeof selected === "string") {
      await importMedia(selected);
    }
  };

  const handleExport = async () => {
    const outputPath = await save({
      defaultPath: "export.mp4",
      filters: [{ name: "MP4 Video", extensions: ["mp4"] }],
    });
    if (!outputPath) return;

    await tauriCommands.startExport({
      outputPath,
      container: "mp4",
      videoCodec: "libx264",
      width: project?.settings.width ?? 1920,
      height: project?.settings.height ?? 1080,
      fps: project?.settings.fps ?? 30,
      crf: 18,
      audioBitrateKbps: 192,
    });
  };

  return (
    <EditorLayout
      topBar={
        <TopBar
          projectName={project?.name ?? "Editor Video"}
          ffmpegStatus={ffmpegStatus}
          onExportClick={handleExport}
        />
      }
      mediaPool={
        <MediaPool
          assets={project?.assets ?? []}
          onImportClick={handleImport}
        />
      }
      preview={
        <VideoPreview
          playheadMs={playheadMs}
          isPlaying={isPlaying}
          onTogglePlayback={togglePlayback}
          onSeek={setPlayheadMs}
        />
      }
      inspector={<InspectorPanel selectedClip={selectedClip} />}
      timeline={
        <Timeline
          tracks={project?.tracks ?? []}
          selectedClipId={selectedClipId}
          onSelectClip={setSelectedClipId}
        />
      }
    />
  );
}

export default App;
