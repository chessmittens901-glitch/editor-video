import { useEffect, useRef, useState } from "react";
import { MoreDotsIcon } from "@/components/icons/MenuIcons";
import type { EditorProject } from "@/types";

interface ProjectCardProps {
  project: EditorProject;
  onOpen: (projectId: string) => void;
  onDuplicate: (projectId: string) => void;
  onRename: (projectId: string) => void;
  onDelete: (projectId: string) => void;
}

export function ProjectCard({
  project,
  onOpen,
  onDuplicate,
  onRename,
  onDelete,
}: ProjectCardProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menuOpen) return;
    const handleOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    window.addEventListener("mousedown", handleOutside);
    return () => window.removeEventListener("mousedown", handleOutside);
  }, [menuOpen]);

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => onOpen(project.id)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") onOpen(project.id);
      }}
      className="group relative aspect-video w-full cursor-pointer rounded-lg border border-[#232328] bg-black transition hover:border-[#3b3b44]"
    >
      {/* Bottom overlay inside the black thumbnail */}
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between rounded-b-lg bg-gradient-to-t from-black/95 via-black/75 to-transparent px-3 pb-2.5 pt-6">
        <div className="flex min-w-0 items-center gap-1 text-[12px] font-medium text-white">
          <span className="truncate">{project.name}</span>
          <span className="shrink-0 text-[#8b8b94]">...</span>
        </div>

        <div ref={menuRef} className="relative shrink-0">
          <button
            type="button"
            aria-label="Opciones del proyecto"
            onClick={(e) => {
              e.stopPropagation();
              setMenuOpen((prev) => !prev);
            }}
            className="flex h-6 w-6 items-center justify-center rounded text-[#a1a1aa] transition hover:bg-[#232329] hover:text-white"
          >
            <MoreDotsIcon className="h-4 w-4" />
          </button>

          {menuOpen && (
            <div
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 bottom-7 z-30 w-36 rounded-lg border border-[#2b2b32] bg-[#1c1c20] py-1 text-[12px] text-[#e4e4e7] shadow-xl"
            >
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onOpen(project.id);
                }}
                className="flex w-full items-center px-3 py-1.5 text-left transition hover:bg-[#2a2a31]"
              >
                Abrir
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onDuplicate(project.id);
                }}
                className="flex w-full items-center px-3 py-1.5 text-left transition hover:bg-[#2a2a31]"
              >
                Duplicar
              </button>
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onRename(project.id);
                }}
                className="flex w-full items-center px-3 py-1.5 text-left transition hover:bg-[#2a2a31]"
              >
                Renombrar
              </button>
              <div className="my-1 border-t border-[#292930]" />
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  onDelete(project.id);
                }}
                className="flex w-full items-center px-3 py-1.5 text-left text-red-400 transition hover:bg-red-500/15"
              >
                Eliminar
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
