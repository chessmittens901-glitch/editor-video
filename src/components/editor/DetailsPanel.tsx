import { useState } from "react";
import type { EditorProject } from "@/types";

interface DetailsPanelProps {
  width: number;
  project: EditorProject;
  onUpdateProject: (updated: EditorProject) => void;
}

export function DetailsPanel({
  width,
  project,
  onUpdateProject,
}: DetailsPanelProps) {
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(project.name);
  const [fps, setFps] = useState(project.settings.fps);
  const [resolution, setResolution] = useState(
    `${project.settings.width}x${project.settings.height}`,
  );

  const handleSave = () => {
    const [w, h] = resolution.split("x").map(Number);
    onUpdateProject({
      ...project,
      name: name.trim() || project.name,
      settings: {
        ...project.settings,
        width: w || 1920,
        height: h || 1080,
        fps: fps || 30,
      },
    });
    setEditing(false);
  };

  return (
    <section
      style={{ width }}
      className="flex shrink-0 flex-col bg-[#161619]"
    >
      <div className="flex h-9 shrink-0 items-center border-b border-[#202024] px-3.5">
        <span className="text-[12px] font-semibold text-[#22c6e6]">
          Detalles
        </span>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto px-3.5 py-3 text-[11px]">
        <div className="grid grid-cols-[118px_1fr] items-center gap-2">
          <span className="text-[#7c7c85]">Nombre:</span>
          {editing ? (
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded border border-[#32323a] bg-[#1e1e23] px-2 py-1 text-[11px] text-white outline-none focus:border-[#22c6e6]"
            />
          ) : (
            <span className="truncate text-[#e4e4e7]">{project.name}</span>
          )}
        </div>

        <div className="grid grid-cols-[118px_1fr] gap-2">
          <span className="text-[#7c7c85]">Ruta:</span>
          <span className="break-all text-[#d4d4d8]">
            AppData/EditorVideo/projects/{project.id}.json
          </span>
        </div>

        <div className="grid grid-cols-[118px_1fr] gap-2">
          <span className="text-[#7c7c85]">Archivos multimedia importados:</span>
          <span className="text-[#d4d4d8]">
            Mantener en la ubicación original
          </span>
        </div>

        <div className="grid grid-cols-[118px_1fr] gap-2">
          <span className="text-[#7c7c85]">Disposición de capas:</span>
          <span className="text-[#d4d4d8]">Activado</span>
        </div>

        <div className="grid grid-cols-[118px_1fr] gap-2">
          <span className="text-[#7c7c85]">Proxy:</span>
          <span className="text-[#d4d4d8]">Desactivado</span>
        </div>

        <div className="border-t border-[#232328] pt-3" />

        <div className="grid grid-cols-[118px_1fr] items-center gap-2">
          <span className="text-[#7c7c85]">Resolución:</span>
          {editing ? (
            <select
              value={resolution}
              onChange={(e) => setResolution(e.target.value)}
              className="rounded border border-[#32323a] bg-[#1e1e23] px-2 py-1 text-[11px] text-white outline-none focus:border-[#22c6e6]"
            >
              <option value="1920x1080">1920x1080 (1080p)</option>
              <option value="1280x720">1280x720 (720p)</option>
              <option value="1080x1920">1080x1920 (Vertical)</option>
              <option value="3840x2160">3840x2160 (4K)</option>
            </select>
          ) : (
            <span className="text-[#d4d4d8]">
              {project.settings.width}x{project.settings.height}
            </span>
          )}
        </div>

        <div className="grid grid-cols-[118px_1fr] items-center gap-2">
          <span className="text-[#7c7c85]">Fotogramas (FPS):</span>
          {editing ? (
            <select
              value={fps}
              onChange={(e) => setFps(Number(e.target.value))}
              className="rounded border border-[#32323a] bg-[#1e1e23] px-2 py-1 text-[11px] text-white outline-none focus:border-[#22c6e6]"
            >
              <option value={24}>24 fps</option>
              <option value={30}>30 fps</option>
              <option value={60}>60 fps</option>
            </select>
          ) : (
            <span className="text-[#d4d4d8]">{project.settings.fps} fps</span>
          )}
        </div>
      </div>

      <div className="flex justify-end gap-2 p-3">
        {editing ? (
          <>
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="rounded-md bg-[#25252a] px-3 py-1.5 text-[11px] font-medium text-[#a1a1aa] transition hover:bg-[#2f2f36]"
            >
              Cancelar
            </button>
            <button
              type="button"
              onClick={handleSave}
              className="rounded-md bg-[#22c6e6] px-3 py-1.5 text-[11px] font-semibold text-[#0b1114] transition hover:bg-[#3cd5f0]"
            >
              Guardar
            </button>
          </>
        ) : (
          <button
            type="button"
            onClick={() => {
              setName(project.name);
              setFps(project.settings.fps);
              setResolution(
                `${project.settings.width}x${project.settings.height}`,
              );
              setEditing(true);
            }}
            className="rounded-md bg-[#25252a] px-3 py-1.5 text-[11px] font-medium text-[#e4e4e7] transition hover:bg-[#2f2f36]"
          >
            Modificar
          </button>
        )}
      </div>
    </section>
  );
}
