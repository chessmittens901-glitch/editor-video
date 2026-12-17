import { PlusIcon } from "@/components/icons/MenuIcons";

interface CreateProjectBannerProps {
  onClick: () => void;
}

export function CreateProjectBanner({ onClick }: CreateProjectBannerProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        background:
          "linear-gradient(108deg, #74eaf7 0%, #3ad3ec 44%, #5ee0f3 60%, #1cb9dc 100%)",
      }}
      className="group flex h-[92px] w-full cursor-pointer items-center justify-center gap-3 rounded-xl shadow-[0_6px_28px_rgba(32,198,229,0.14)] transition duration-150 hover:brightness-105 active:scale-[0.997]"
    >
      <span className="flex h-7 w-7 items-center justify-center rounded-[7px] bg-[#0e1518] text-[#5ce1f2]">
        <PlusIcon className="h-4 w-4" />
      </span>
      <span className="text-[20px] font-semibold tracking-tight text-[#0b1114]">
        Crear proyecto
      </span>
    </button>
  );
}
