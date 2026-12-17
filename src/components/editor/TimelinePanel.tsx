import {
  LinkClipIcon,
  MagnetIcon,
  MicIcon,
  RedoIcon,
  SplitIcon,
  TimelineClipIcon,
  UndoIcon,
} from "@/components/icons/EditorIcons";
import {
  ChevronDownIcon,
  PlusIcon,
  TrashIcon,
} from "@/components/icons/MenuIcons";

const TIMECODES = [
  "00:00:00:00",
  "00:00:01:00",
  "00:00:02:00",
  "00:00:03:00",
  "00:00:04:00",
  "00:00:05:00",
  "00:00:06:00",
  "00:00:07:00",
  "00:00:08:00",
];

export function TimelinePanel() {
  return (
    <section className="flex h-[245px] shrink-0 flex-col border-t border-[#222226] bg-[#121214]">
      {/* Timeline Toolbar */}
      <div className="flex h-9 shrink-0 items-center justify-between border-b border-[#1e1e22] px-3">
        {/* Left tools */}
        <div className="flex items-center gap-1.5 text-[#9b9ba3]">
          <button
            type="button"
            aria-label="Añadir pista"
            className="flex h-6 w-6 items-center justify-center rounded transition hover:bg-[#222227] hover:text-white"
          >
            <PlusIcon className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            aria-label="Herramienta de selección"
            className="flex h-6 items-center gap-1 rounded px-1.5 text-[#e4e4e7] transition hover:bg-[#222227]"
          >
            <span className="text-[11px]">↖</span>
            <ChevronDownIcon className="h-2.5 w-2.5 text-[#8e8e96]" />
          </button>

          <span className="mx-1 h-3.5 w-px bg-[#25252b]" />

          <button
            type="button"
            aria-label="Deshacer"
            className="flex h-6 w-6 items-center justify-center rounded transition hover:bg-[#222227] hover:text-white"
          >
            <UndoIcon className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            aria-label="Rehacer"
            className="flex h-6 w-6 items-center justify-center rounded transition hover:bg-[#222227] hover:text-white"
          >
            <RedoIcon className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            aria-label="Dividir"
            className="flex h-6 w-6 items-center justify-center rounded transition hover:bg-[#222227] hover:text-white"
          >
            <SplitIcon className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            aria-label="Eliminar"
            className="flex h-6 w-6 items-center justify-center rounded transition hover:bg-[#222227] hover:text-white"
          >
            <TrashIcon className="h-3.5 w-3.5" />
          </button>
        </div>

        {/* Right tools */}
        <div className="flex items-center gap-2 text-[#9b9ba3]">
          <button
            type="button"
            aria-label="Grabar voz"
            className="flex h-6 w-6 items-center justify-center rounded transition hover:bg-[#222227] hover:text-white"
          >
            <MicIcon className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            aria-label="Ajuste magnético"
            className="flex h-6 w-6 items-center justify-center rounded bg-[#18292e] text-[#22c6e6]"
          >
            <MagnetIcon className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            aria-label="Vincular clips"
            className="flex h-6 w-6 items-center justify-center rounded bg-[#18292e] text-[#22c6e6]"
          >
            <LinkClipIcon className="h-3.5 w-3.5" />
          </button>

          <span className="mx-1 h-3.5 w-px bg-[#25252b]" />

          <div className="flex items-center gap-1.5 text-[11px]">
            <span className="text-[#8e8e96]">−</span>
            <div className="relative h-1 w-20 rounded-full bg-[#2a2a30]">
              <div className="absolute top-1/2 left-4 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-white" />
            </div>
            <span className="text-[#8e8e96]">+</span>
          </div>
        </div>
      </div>

      {/* Timecode Ruler */}
      <div className="relative flex h-6 shrink-0 items-center justify-between border-b border-[#1b1b1f] px-8 font-mono text-[10px] text-[#6b6b73]">
        {TIMECODES.map((tc) => (
          <div key={tc} className="flex items-center gap-1">
            <span className="h-2 w-px bg-[#2e2e35]" />
            <span>{tc}</span>
          </div>
        ))}

        {/* Playhead Cap */}
        <div className="absolute top-0.5 left-12 flex flex-col items-center">
          <div className="flex h-4 w-3 items-center justify-center rounded-sm bg-white text-[9px] font-bold text-black">
            0
          </div>
        </div>
      </div>

      {/* Empty Track Dropzone */}
      <div className="relative flex flex-1 items-center px-12">
        {/* Vertical playhead line */}
        <div className="pointer-events-none absolute top-0 bottom-0 left-[54px] w-px bg-white/80" />

        <div className="flex h-16 w-full items-center gap-2.5 rounded-lg border border-dashed border-[#2c2c33] bg-[#161619]/70 px-4 text-[11px] text-[#7c7c85]">
          <TimelineClipIcon className="h-4 w-4 text-[#6b6b73]" />
          <span>Arrastra el material aquí y empieza a crear</span>
        </div>
      </div>
    </section>
  );
}
