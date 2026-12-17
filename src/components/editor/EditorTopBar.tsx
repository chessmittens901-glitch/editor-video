import { useEffect, useRef, useState } from "react";
import { WindowControls } from "@/components/common/WindowControls";
import {
  ExportArrowIcon,
  LayoutPanelIcon,
} from "@/components/icons/EditorIcons";
import { ChevronDownIcon, FeedbackIcon } from "@/components/icons/MenuIcons";

interface EditorTopBarProps {
  projectName: string;
  onBackHome: () => void;
  onExport: () => void;
}

export function EditorTopBar({
  projectName,
  onBackHome,
  onExport,
}: EditorTopBarProps) {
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
    <header
      data-tauri-drag-region
      className="flex h-10 shrink-0 items-center justify-between border-b border-[#202024] bg-[#111113] px-3 select-none"
    >
      {/* Left: Menú dropdown (no CapCut logo) */}
      <div ref={menuRef} className="relative flex items-center gap-2">
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          className="flex items-center gap-1.5 rounded-md bg-[#1c1c20] px-2.5 py-1 text-[12px] font-medium text-[#e4e4e7] transition hover:bg-[#25252b]"
        >
          <span>Menú</span>
          <ChevronDownIcon className="h-3 w-3 text-[#8e8e96]" />
        </button>

        {menuOpen && (
          <div className="absolute top-8 left-0 z-40 w-44 rounded-lg border border-[#2b2b32] bg-[#1c1c20] py-1 text-[12px] text-[#e4e4e7] shadow-xl">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onBackHome();
              }}
              className="flex w-full items-center px-3 py-1.5 text-left transition hover:bg-[#2a2a31]"
            >
              Volver a Inicio
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onExport();
              }}
              className="flex w-full items-center px-3 py-1.5 text-left transition hover:bg-[#2a2a31]"
            >
              Exportar proyecto
            </button>
          </div>
        )}
      </div>

      {/* Center: Project title */}
      <div
        data-tauri-drag-region
        className="pointer-events-none text-[12px] font-medium text-[#e4e4e7]"
      >
        {projectName}
      </div>

      {/* Right: Layout preset, Feedback, Exportar, Window controls */}
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          aria-label="Diseño de paneles"
          className="flex h-7 items-center gap-1 rounded-md px-1.5 text-[#a1a1aa] transition hover:bg-[#232328] hover:text-white"
        >
          <LayoutPanelIcon className="h-4 w-4" />
          <ChevronDownIcon className="h-2.5 w-2.5" />
        </button>

        <button
          type="button"
          aria-label="Comentarios"
          className="flex h-7 w-7 items-center justify-center rounded-md text-[#a1a1aa] transition hover:bg-[#232328] hover:text-white"
        >
          <FeedbackIcon className="h-4 w-4" />
        </button>

        <button
          type="button"
          onClick={onExport}
          className="ml-1 flex h-7 items-center gap-1.5 rounded-md bg-[#22c6e6] px-3 text-[12px] font-semibold text-[#0b1114] transition hover:bg-[#3cd5f0]"
        >
          <ExportArrowIcon className="h-3.5 w-3.5" />
          <span>Exportar</span>
        </button>

        <span className="mx-1 h-3.5 w-px bg-[#2b2b30]" />

        <WindowControls />
      </div>
    </header>
  );
}
