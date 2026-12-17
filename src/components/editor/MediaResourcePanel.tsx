import { useState } from "react";
import {
  AudioTabIcon,
  EffectsTabIcon,
  MediaTabIcon,
  RecordCamIcon,
  StickersTabIcon,
  TextTabIcon,
  TransitionsTabIcon,
} from "@/components/icons/EditorIcons";
import { ChevronDownIcon, PlusIcon } from "@/components/icons/MenuIcons";
import type { MediaAsset } from "@/types";

interface MediaResourcePanelProps {
  width: number;
  assets: MediaAsset[];
  onImport: () => void;
  onAddAssetToTimeline: (asset: MediaAsset) => void;
}

const TOP_TABS = [
  { id: "media", label: "Archivos multimedia", Icon: MediaTabIcon },
  { id: "audio", label: "Audio", Icon: AudioTabIcon },
  { id: "text", label: "Texto", Icon: TextTabIcon },
  { id: "stickers", label: "Stickers", Icon: StickersTabIcon },
  { id: "effects", label: "Efectos", Icon: EffectsTabIcon },
  { id: "transitions", label: "Transiciones", Icon: TransitionsTabIcon },
] as const;

const SUB_ITEMS = [
  { id: "files", label: "Archivos" },
  { id: "timeline", label: "Línea de tiempo" },
  { id: "subprojects", label: "Proyectos sec..." },
] as const;

export function MediaResourcePanel({
  width,
  assets,
  onImport,
  onAddAssetToTimeline,
}: MediaResourcePanelProps) {
  const [activeTab, setActiveTab] = useState<string>("media");
  const [activeSub, setActiveSub] = useState<string>("files");
  const [importExpanded, setImportExpanded] = useState(true);

  return (
    <section
      style={{ width }}
      className="flex shrink-0 flex-col bg-[#161619]"
    >
      {/* Category icon tabs */}
      <div className="flex h-12 shrink-0 items-center justify-between border-b border-[#202024] px-1.5">
        <div className="flex items-center gap-0.5 overflow-x-auto">
          {TOP_TABS.map(({ id, label, Icon }) => {
            const active = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setActiveTab(id)}
                className={`flex shrink-0 flex-col items-center justify-center rounded px-1.5 py-1 text-[10px] transition ${
                  active
                    ? "text-[#22c6e6]"
                    : "text-[#9b9ba3] hover:text-white"
                }`}
              >
                <Icon className="mb-0.5 h-4 w-4" />
                <span className="max-w-[66px] truncate leading-tight">
                  {label}
                </span>
              </button>
            );
          })}
        </div>
        <span className="px-1 text-[11px] text-[#71717a]">&gt;</span>
      </div>

      {/* Sub-sidebar + Content */}
      <div className="flex min-h-0 flex-1">
        <aside className="flex w-[104px] shrink-0 flex-col gap-0.5 border-r border-[#202024] px-1.5 py-2 text-[11px]">
          <button
            type="button"
            onClick={() => setImportExpanded((prev) => !prev)}
            className="flex items-center justify-between px-2 py-1.5 font-medium text-[#22c6e6]"
          >
            <span>Importar</span>
            <ChevronDownIcon
              className={`h-2.5 w-2.5 transition-transform ${
                importExpanded ? "rotate-180" : ""
              }`}
            />
          </button>

          {importExpanded &&
            SUB_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSub(item.id)}
                className={`truncate rounded px-2 py-1.5 text-left transition ${
                  activeSub === item.id
                    ? "bg-[#1f2428] font-medium text-[#22c6e6]"
                    : "text-[#9b9ba3] hover:bg-[#1f1f24] hover:text-white"
                }`}
              >
                {item.label}
              </button>
            ))}

          <div className="mt-1 flex items-center justify-between px-2 py-1.5 text-[#9b9ba3]">
            <span>Tuyos</span>
            <ChevronDownIcon className="h-2.5 w-2.5" />
          </div>
          <div className="flex items-center justify-between px-2 py-1.5 text-[#9b9ba3]">
            <span>Biblioteca</span>
            <ChevronDownIcon className="h-2.5 w-2.5" />
          </div>
        </aside>

        <div className="flex min-w-0 flex-1 flex-col gap-2.5 p-2.5">
          {activeTab !== "media" ? (
            <div className="flex flex-1 flex-col items-center justify-center rounded-lg border border-[#27272c] bg-[#1d1d21] p-4 text-center">
              <p className="text-[12px] font-medium text-white capitalize">
                {TOP_TABS.find((t) => t.id === activeTab)?.label}
              </p>
              <p className="mt-1.5 text-[11px] text-[#7c7c85]">
                Sin elementos en esta categoría todavía.
              </p>
            </div>
          ) : assets.length === 0 ? (
            <button
              type="button"
              onClick={onImport}
              className="flex flex-1 flex-col items-center justify-center rounded-lg border border-[#27272c] bg-[#1d1d21] p-4 text-center transition hover:border-[#34343b] hover:bg-[#222227]"
            >
              <div className="flex items-center gap-1.5">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#22c6e6] text-[#0b1114]">
                  <PlusIcon className="h-3.5 w-3.5" />
                </span>
                <span className="text-[13px] font-medium text-white">
                  Importar
                </span>
              </div>
              <p className="mt-2 text-[11px] leading-relaxed text-[#7c7c85]">
                Arrastra y suelta los videos, las fotos y los archivos de audio
                aquí
              </p>
            </button>
          ) : (
            <div className="flex flex-1 flex-col gap-1.5 overflow-y-auto">
              <button
                type="button"
                onClick={onImport}
                className="flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-md border border-dashed border-[#34343c] bg-[#1a1a1f] text-[11px] font-medium text-[#22c6e6] transition hover:bg-[#222228]"
              >
                <PlusIcon className="h-3.5 w-3.5" />
                <span>Importar más</span>
              </button>
              {assets.map((asset) => (
                <button
                  key={asset.id}
                  type="button"
                  onClick={() => onAddAssetToTimeline(asset)}
                  title="Clic para añadir a la línea de tiempo"
                  className="flex items-center justify-between rounded-md border border-[#27272c] bg-[#1d1d21] px-2.5 py-2 text-left text-[11px] transition hover:border-[#22c6e6]/60 hover:bg-[#222228]"
                >
                  <span className="truncate text-white">{asset.name}</span>
                  <span className="ml-2 shrink-0 text-[#7c7c85]">
                    {(asset.durationMs / 1000).toFixed(1)}s
                  </span>
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={onImport}
            className="flex h-8 shrink-0 items-center justify-center gap-1.5 rounded-md border border-[#2d2d33] bg-[#232328] text-[12px] font-medium text-[#e4e4e7] transition hover:bg-[#2c2c32]"
          >
            <RecordCamIcon className="h-3.5 w-3.5" />
            <span>Grabar</span>
          </button>
        </div>
      </div>
    </section>
  );
}
