import { getCurrentWindow } from "@tauri-apps/api/window";
import {
  CloseIcon,
  MaximizeIcon,
  MinimizeIcon,
} from "@/components/icons/MenuIcons";

export function WindowControls() {
  const handleMinimize = async () => {
    try {
      await getCurrentWindow().minimize();
    } catch {
      // Ignore outside Tauri runtime
    }
  };

  const handleToggleMaximize = async () => {
    try {
      await getCurrentWindow().toggleMaximize();
    } catch {
      // Ignore outside Tauri runtime
    }
  };

  const handleClose = async () => {
    try {
      await getCurrentWindow().close();
    } catch {
      // Ignore outside Tauri runtime
    }
  };

  return (
    <div className="flex items-center gap-0.5 text-[#9b9ba3]">
      <button
        type="button"
        onClick={() => void handleMinimize()}
        aria-label="Minimizar"
        className="flex h-7 w-7 items-center justify-center rounded-md transition hover:bg-[#232328] hover:text-white"
      >
        <MinimizeIcon className="h-3.5 w-3.5" />
      </button>

      <button
        type="button"
        onClick={() => void handleToggleMaximize()}
        aria-label="Maximizar"
        className="flex h-7 w-7 items-center justify-center rounded-md transition hover:bg-[#232328] hover:text-white"
      >
        <MaximizeIcon className="h-3.5 w-3.5" />
      </button>

      <button
        type="button"
        onClick={() => void handleClose()}
        aria-label="Cerrar"
        className="flex h-7 w-7 items-center justify-center rounded-md transition hover:bg-red-500/20 hover:text-red-400"
      >
        <CloseIcon className="h-3.5 w-3.5" />
      </button>
    </div>
  );
}
