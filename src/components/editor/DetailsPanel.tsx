import type { EditorProject } from "@/types";

interface DetailsPanelProps {
  project: EditorProject;
}

export function DetailsPanel({ project }: DetailsPanelProps) {
  return (
    <section className="flex w-[300px] shrink-0 flex-col bg-[#161619]">
      <div className="flex h-9 shrink-0 items-center border-b border-[#202024] px-3.5">
        <span className="text-[12px] font-semibold text-[#22c6e6]">
          Detalles
        </span>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto px-3.5 py-3 text-[11px]">
        <div className="grid grid-cols-[118px_1fr] gap-2">
          <span className="text-[#7c7c85]">Nombre:</span>
          <span className="truncate text-[#e4e4e7]">{project.name}</span>
        </div>

        <div className="grid grid-cols-[118px_1fr] gap-2">
          <span className="text-[#7c7c85]">Ruta:</span>
          <span className="break-all text-[#d4d4d8]">
            C:/Users/leive/EditorVideo/Projects/{project.name}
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

        <div className="grid grid-cols-[118px_1fr] gap-2">
          <span className="text-[#7c7c85]">Relación de aspecto:</span>
          <span className="text-[#d4d4d8]">Original</span>
        </div>

        <div className="grid grid-cols-[118px_1fr] gap-2">
          <span className="text-[#7c7c85]">Resolución:</span>
          <span className="text-[#d4d4d8]">Adaptado</span>
        </div>
      </div>

      <div className="flex justify-end p-3">
        <button
          type="button"
          className="rounded-md bg-[#25252a] px-3 py-1.5 text-[11px] font-medium text-[#e4e4e7] transition hover:bg-[#2f2f36]"
        >
          Modificar
        </button>
      </div>
    </section>
  );
}
