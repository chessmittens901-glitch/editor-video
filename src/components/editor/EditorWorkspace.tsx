import { useState } from "react";
import { DetailsPanel } from "@/components/editor/DetailsPanel";
import { EditorTopBar } from "@/components/editor/EditorTopBar";
import { MediaResourcePanel } from "@/components/editor/MediaResourcePanel";
import { PlayerPanel } from "@/components/editor/PlayerPanel";
import { TimelinePanel } from "@/components/editor/TimelinePanel";
import type { EditorProject } from "@/types";

interface EditorWorkspaceProps {
  project: EditorProject;
  onBackHome: () => void;
  onImportMedia: () => void;
  onExportProject: () => void;
}

export function EditorWorkspace({
  project,
  onBackHome,
  onImportMedia,
  onExportProject,
}: EditorWorkspaceProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="flex h-screen w-screen select-none flex-col overflow-hidden bg-[#111113] text-white">
      <EditorTopBar
        projectName={project.name}
        onBackHome={onBackHome}
        onExport={onExportProject}
      />

      <div className="flex min-h-0 flex-1">
        <MediaResourcePanel
          assets={project.assets}
          onImport={onImportMedia}
        />

        <PlayerPanel
          isPlaying={isPlaying}
          onTogglePlay={() => setIsPlaying((prev) => !prev)}
        />

        <DetailsPanel project={project} />
      </div>

      <TimelinePanel />
    </div>
  );
}
