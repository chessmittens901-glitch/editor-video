import { WindowControls } from "@/components/common/WindowControls";
import { FeedbackIcon, SettingsIcon } from "@/components/icons/MenuIcons";

export function TitleBar() {
  return (
    <header
      data-tauri-drag-region
      className="flex h-11 shrink-0 items-center justify-end px-4"
    >
      <div className="flex items-center gap-1 text-[#9b9ba3]">
        <button
          type="button"
          aria-label="Comentarios"
          className="flex h-7 w-7 items-center justify-center rounded-md transition hover:bg-[#232328] hover:text-white"
        >
          <FeedbackIcon className="h-4 w-4" />
        </button>

        <button
          type="button"
          aria-label="Configuración"
          className="flex h-7 w-7 items-center justify-center rounded-md transition hover:bg-[#232328] hover:text-white"
        >
          <SettingsIcon className="h-4 w-4" />
        </button>

        <span className="mx-2 h-3.5 w-px bg-[#2b2b30]" />

        <WindowControls />
      </div>
    </header>
  );
}
