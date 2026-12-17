import {
  CropFocusIcon,
  FullscreenIcon,
  HamburgerIcon,
  PlayTriangleIcon,
} from "@/components/icons/EditorIcons";
import { ChevronDownIcon, GridViewIcon } from "@/components/icons/MenuIcons";

interface PlayerPanelProps {
  isPlaying: boolean;
  onTogglePlay: () => void;
}

export function PlayerPanel({ isPlaying, onTogglePlay }: PlayerPanelProps) {
  return (
    <section className="flex min-w-0 flex-1 flex-col border-r border-[#202024] bg-[#131316]">
      {/* Header */}
      <div className="flex h-9 shrink-0 items-center justify-between border-b border-[#1c1c20] px-3">
        <span className="text-[11px] text-[#a1a1aa]">
          Reproductor-Línea de tiempo 01
        </span>
        <button
          type="button"
          aria-label="Opciones del reproductor"
          className="flex h-6 w-6 items-center justify-center rounded text-[#8e8e96] transition hover:bg-[#1f1f24] hover:text-white"
        >
          <HamburgerIcon className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Preview Canvas */}
      <div className="flex min-h-0 flex-1 items-center justify-center p-4">
        <div className="aspect-video w-full max-w-[540px] border border-[#2a2a30] bg-[#141417]" />
      </div>

      {/* Transport Bar */}
      <div className="flex h-9 shrink-0 items-center justify-between border-t border-[#1c1c20] px-3">
        <div className="flex items-center gap-2 font-mono text-[11px]">
          <span>
            <span className="text-[#22c6e6]">00:00:00:00</span>{" "}
            <span className="text-[#6b6b73]">/ 00:00:00:00</span>
          </span>
          <button
            type="button"
            aria-label="Miniaturas de fotogramas"
            className="text-[#71717a] transition hover:text-white"
          >
            <GridViewIcon className="h-3.5 w-3.5" />
          </button>
        </div>

        <button
          type="button"
          onClick={onTogglePlay}
          aria-label={isPlaying ? "Pausar" : "Reproducir"}
          className="flex h-7 w-7 items-center justify-center rounded text-white transition hover:bg-[#232328]"
        >
          <PlayTriangleIcon className="h-3.5 w-3.5" />
        </button>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            className="rounded bg-[#1f1f24] px-2 py-0.5 text-[11px] text-[#d4d4d8] transition hover:bg-[#28282f]"
          >
            Completa
          </button>

          <button
            type="button"
            aria-label="Ajustar vista"
            className="flex h-6 w-6 items-center justify-center rounded text-[#9b9ba3] transition hover:bg-[#232328] hover:text-white"
          >
            <CropFocusIcon className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            className="flex items-center gap-1 rounded bg-[#1f1f24] px-2 py-0.5 text-[11px] text-[#d4d4d8] transition hover:bg-[#28282f]"
          >
            <span>Relación</span>
            <ChevronDownIcon className="h-2.5 w-2.5 text-[#8e8e96]" />
          </button>

          <button
            type="button"
            aria-label="Pantalla completa"
            className="flex h-6 w-6 items-center justify-center rounded text-[#9b9ba3] transition hover:bg-[#232328] hover:text-white"
          >
            <FullscreenIcon className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </section>
  );
}
