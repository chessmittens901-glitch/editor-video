import {
  ChevronDownIcon,
  GridViewIcon,
  SearchIcon,
  TrashIcon,
} from "@/components/icons/MenuIcons";

export function ProjectsToolbar() {
  return (
    <div className="flex items-center justify-between">
      <h2 className="text-[13px] font-semibold text-white">Proyectos</h2>

      <div className="flex items-center gap-1.5 text-[#a1a1aa]">
        <button
          type="button"
          aria-label="Buscar proyectos"
          className="flex h-7 w-7 items-center justify-center rounded-md bg-[#1c1c20] transition hover:bg-[#26262b] hover:text-white"
        >
          <SearchIcon className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          aria-label="Cambiar vista"
          className="flex h-7 items-center gap-1.5 rounded-md bg-[#1c1c20] px-2 transition hover:bg-[#26262b] hover:text-white"
        >
          <GridViewIcon className="h-3.5 w-3.5" />
          <ChevronDownIcon className="h-2.5 w-2.5 text-[#7c7c85]" />
        </button>

        <button
          type="button"
          aria-label="Papelera"
          className="flex h-7 w-7 items-center justify-center rounded-md bg-[#1c1c20] transition hover:bg-[#26262b] hover:text-white"
        >
          <TrashIcon className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}
