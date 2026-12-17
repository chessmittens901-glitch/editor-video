import { getCurrentWindow } from "@tauri-apps/api/window";
import {
  CloseIcon,
  FeedbackIcon,
  MaximizeIcon,
  MinimizeIcon,
  SettingsIcon,
} from "@/components/icons/MenuIcons";

export function TitleBar() {
  const handleMinimize = () => {
    try {
      void getCurrentWindow().minimize();
    } catch {
      // Ignore outside Tauri runtime
    }
  };

  const handleToggleMaximize = () => {
    try {
      void getCurrentWindow().toggleMaximize();
    } catch {
      // Ignore outside Tauri runtime
    }
  };

  const handleClose = () => {
    try {
      void getCurrentWindow().close();
    } catch {
      // Ignore outside Tauri runtime
    }
  };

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

        <button
          type="button"
          onClick={handleMinimize}
          aria-label="Minimizar"
          className="flex h-7 w-7 items-center justify-center rounded-md transition hover:bg-[#232328] hover:text-white"
        >
          <MinimizeIcon className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={handleToggleMaximize}
          aria-label="Maximizar"
          className="flex h-7 w-7 items-center justify-center rounded-md transition hover:bg-[#232328] hover:text-white"
        >
          <MaximizeIcon className="h-3.5 w-3.5" />
        </button>

        <button
          type="button"
          onClick={handleClose}
          aria-label="Cerrar"
          className="flex h-7 w-7 items-center justify-center rounded-md transition hover:bg-red-500/20 hover:text-red-400"
        >
          <CloseIcon className="h-3.5 w-3.5" />
        </button>
      </div>
    </header>
  );
}
