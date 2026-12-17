import { useEffect, useState } from "react";
import { open, save } from "@tauri-apps/plugin-dialog";
import { EditorWorkspace } from "@/components/editor/EditorWorkspace";
import { HomeMenu } from "@/components/home/HomeMenu";
import { tauriCommands } from "@/services/tauri/commands";
import type { EditorProject } from "@/types";

const STORAGE_KEY = "editor_video_projects_v1";

function buildLocalProject(name: string): EditorProject {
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
    tracks: [
      {
        id: crypto.randomUUID(),
        name: "Video 1",
        kind: "video",
        muted: false,
        locked: false,
        clips: [],
      },
      {
        id: crypto.randomUUID(),
        name: "Audio 1",
        kind: "audio",
        muted: false,
        locked: false,
        clips: [],
      },
    ],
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
    let active = true;
    tauriCommands
      .listProjects()
      .then((diskProjects) => {
        if (!active || diskProjects.length === 0) return;
        setProjects((prev) => {
          const map = new Map(prev.map((p) => [p.id, p]));
          for (const p of diskProjects) {
            if (!map.has(p.id)) map.set(p.id, p);
          }
          return Array.from(map.values());
        });
      })
      .catch(() => {
        // Running outside Tauri runtime
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
    } catch {
      // Ignore storage quota errors
    }
  }, [projects]);

  const activeProject =
    projects.find((p) => p.id === activeProjectId) ?? null;

  const persistProject = (project: EditorProject) => {
    tauriCommands.saveProject(project).catch(() => {});
  };

  const handleCreateProject = () => {
    const nextIndex = projects.length + 1;
    const created = buildLocalProject(`Proyecto ${nextIndex}`);
    setProjects((prev) => [created, ...prev]);
    setActiveProjectId(created.id);
    persistProject(created);
  };

  const handleUpdateProject = (updated: EditorProject) => {
    setProjects((prev) =>
      prev.map((p) => (p.id === updated.id ? updated : p)),
    );
    persistProject(updated);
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
    persistProject(copy);
  };

  const handleRenameProject = (projectId: string) => {
    const target = projects.find((p) => p.id === projectId);
    if (!target) return;
    const newName = window.prompt("Nuevo nombre del proyecto:", target.name);
    if (!newName || !newName.trim()) return;
    const updated = { ...target, name: newName.trim() };
    handleUpdateProject(updated);
  };

  const handleDeleteProject = (projectId: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== projectId));
    if (activeProjectId === projectId) {
      setActiveProjectId(null);
    }
    tauriCommands.deleteProject(projectId).catch(() => {});
  };

  const handleClearAllProjects = () => {
    for (const p of projects) {
      tauriCommands.deleteProject(p.id).catch(() => {});
    }
    setProjects([]);
    setActiveProjectId(null);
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
      handleUpdateProject({
        ...activeProject,
        assets: [...activeProject.assets, asset],
      });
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
        onUpdateProject={handleUpdateProject}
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
      onClearAllProjects={handleClearAllProjects}
    />
  );
}

export default App;
