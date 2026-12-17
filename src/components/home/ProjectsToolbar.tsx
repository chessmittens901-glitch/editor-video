import { useState } from "react";
import {
  ChevronDownIcon,
  GridViewIcon,
  SearchIcon,
  TrashIcon,
} from "@/components/icons/MenuIcons";

interface ProjectsToolbarProps {
  searchQuery: string;
  onSearchChange: (q: string) => void;
  viewMode: "grid" | "list";
  onToggleViewMode: () => void;
  onClearAll: () => void;
  hasProjects: boolean;
}

export function ProjectsToolbar({
  searchQuery,
  onSearchChange,
  viewMode,
  onToggleViewMode,
  onClearAll,
  hasProjects,
}: ProjectsToolbarProps) {
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <div className="flex items-center justify-between gap-3">
      <h2 className="text-[13px] font-semibold text-white">Proyectos</h2>

      <div className="flex items-center gap-1.5 text-[#a1a1aa]">
        {searchOpen && (
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Buscar..."
            autoFocus
            className="h-7 w-40 rounded-md border border-[#2c2c34] bg-[#18181c] px-2.5 text-[12px] text-white placeholder-[#6b6b73] outline-none focus:border-[#22c6e6]"
          />
        )}

        <button
          type="button"
          onClick={() => {
            if (searchOpen && searchQuery) onSearchChange("");
            setSearchOpen((prev) => !prev);
          }}
          aria-label="Buscar proyectos"
          className={`flex h-7 w-7 items-center justify-center rounded-md transition ${
            searchOpen
              ? "bg-[#26262b] text-white"
              : "bg-[#1c1c20] hover:bg-[#26262b] hover:text-white"
          }`}
        >
          <SearchIcon className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={onToggleViewMode}
          aria-label="Cambiar vista"
          title={viewMode === "grid" ? "Vista en lista" : "Vista en cuadrícula"}
          className="flex h-7 items-center gap-1.5 rounded-md bg-[#1c1c20] px-2 transition hover:bg-[#26262b] hover:text-white"
        >
          <GridViewIcon className="h-3.5 w-3.5" />
          <ChevronDownIcon className="h-2.5 w-2.5 text-[#7c7c85]" />
        </button>

        <button
          type="button"
          disabled={!hasProjects}
          onClick={onClearAll}
          aria-label="Vaciar proyectos"
          title="Eliminar todos los proyectos"
          className="flex h-7 w-7 items-center justify-center rounded-md bg-[#1c1c20] transition hover:bg-red-500/20 hover:text-red-400 disabled:cursor-not-allowed disabled:opacity-40"
        >
          <TrashIcon className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
