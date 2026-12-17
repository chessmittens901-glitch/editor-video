import { useEffect, useState } from "react";
import { open, save } from "@tauri-apps/plugin-dialog";
import { EditorWorkspace } from "@/components/editor/EditorWorkspace";
import { HomeMenu } from "@/components/home/HomeMenu";
import { tauriCommands } from "@/services/tauri/commands";
import type { EditorProject } from "@/types";

const STORAGE_KEY = "editor_video_projects_v1";

function buildFallbackProject(name: string): EditorProject {
  return {
    id: crypto.randomUUID(),
    name,
    settings: {
      width: 1920,
      height: 1080,
      fps: 30,
      sampleRate: 48000,
    },
    assets: [],
    tracks: [],
  };
}

export function App() {
  const [projects, setProjects] = useState<EditorProject[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as EditorProject[]) : [];
    } catch {
      return [];
    }
  });
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    } catch {
      // Ignore storage quota errors
    }
  }, [projects]);

  const activeProject =
    projects.find((p) => p.id === activeProjectId) ?? null;

  const handleCreateProject = async () => {
    const nextIndex = projects.length + 1;
    const defaultName = `Proyecto ${nextIndex}`;

    let created: EditorProject;
    try {
      created = await tauriCommands.createProject(defaultName);
    } catch {
      created = buildFallbackProject(defaultName);
    }

    setProjects((prev) => [created, ...prev]);
    setActiveProjectId(created.id);
  };

  const handleDuplicateProject = (projectId: string) => {
    const source = projects.find((p) => p.id === projectId);
    if (!source) return;
    const copy: EditorProject = {
      ...source,
      id: crypto.randomUUID(),
      name: `${source.name} (copia)`,
    };
    setProjects((prev) => [copy, ...prev]);
  };

  const handleRenameProject = (projectId: string) => {
    const target = projects.find((p) => p.id === projectId);
    if (!target) return;
    const newName = window.prompt("Nuevo nombre del proyecto:", target.name);
    if (!newName || !newName.trim()) return;
    setProjects((prev) =>
      prev.map((p) =>
        p.id === projectId ? { ...p, name: newName.trim() } : p,
      ),
    );
  };

  const handleDeleteProject = (projectId: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== projectId));
    if (activeProjectId === projectId) {
      setActiveProjectId(null);
    }
  };

  const handleImportMedia = async () => {
    if (!activeProject) return;
    try {
      const selected = await open({
        multiple: false,
        filters: [
          {
            name: "Media",
            extensions: ["mp4", "mov", "mkv", "webm", "mp3", "wav", "png", "jpg"],
          },
        ],
      });
      if (typeof selected !== "string") return;
      const asset = await tauriCommands.importMedia(selected);
      setProjects((prev) =>
        prev.map((p) =>
          p.id === activeProject.id
            ? { ...p, assets: [...p.assets, asset] }
            : p,
        ),
      );
    } catch {
      // Ignore outside Tauri runtime
    }
  };

  const handleExportProject = async () => {
    if (!activeProject) return;
    try {
      const outputPath = await save({
        defaultPath: `${activeProject.name}.mp4`,
        filters: [{ name: "MP4 Video", extensions: ["mp4"] }],
      });
      if (!outputPath) return;
      await tauriCommands.startExport({
        outputPath,
        container: "mp4",
        videoCodec: "libx264",
        width: activeProject.settings.width,
        height: activeProject.settings.height,
        fps: activeProject.settings.fps,
        crf: 18,
        audioBitrateKbps: 192,
      });
    } catch {
      // Ignore outside Tauri runtime
    }
  };

  if (activeProject) {
    return (
      <EditorWorkspace
        project={activeProject}
        onBackHome={() => setActiveProjectId(null)}
        onImportMedia={handleImportMedia}
        onExportProject={handleExportProject}
      />
    );
  }

  return (
    <HomeMenu
      projects={projects}
      onCreateProject={handleCreateProject}
      onOpenProject={setActiveProjectId}
      onDuplicateProject={handleDuplicateProject}
      onRenameProject={handleRenameProject}
      onDeleteProject={handleDeleteProject}
    />
  );
}

export default App;
