import { BrandMark, HomeIcon } from "@/components/icons/MenuIcons";

interface SidebarProps {
  activeTab: "home";
}

export function Sidebar({ activeTab }: SidebarProps) {
  return (
    <aside className="flex w-[216px] shrink-0 flex-col border-r border-[#212125] bg-[#161619]">
      <div
        data-tauri-drag-region
        className="flex h-12 items-center gap-2 px-5 text-[#55555d]"
      >
        <BrandMark className="h-[18px] w-[18px]" />
        <span className="text-[13px] font-medium tracking-tight">CapCut</span>
      </div>

      <nav className="px-3 pt-4">
        <button
          type="button"
          className={`flex w-full items-center gap-3 rounded-lg px-3.5 py-2.5 text-[13px] font-medium transition ${
            activeTab === "home"
              ? "bg-[#26262b] text-white"
              : "text-[#9ca3af] hover:bg-[#1f1f24] hover:text-white"
          }`}
        >
          <HomeIcon className="h-4 w-4 shrink-0 text-white" />
          <span>Inicio</span>
        </button>
      </nav>
    </aside>
  );
}
