import { CreateProjectBanner } from "@/components/home/CreateProjectBanner";
import { ProjectsToolbar } from "@/components/home/ProjectsToolbar";
import { Sidebar } from "@/components/home/Sidebar";
import { TitleBar } from "@/components/home/TitleBar";

interface HomeMenuProps {
  onCreateProject: () => void;
}

export function HomeMenu({ onCreateProject }: HomeMenuProps) {
  return (
    <div className="flex h-screen w-screen select-none overflow-hidden bg-[#111113] text-white">
      <Sidebar activeTab="home" />

      <div className="flex min-w-0 flex-1 flex-col">
        <TitleBar />

        <main className="flex flex-1 flex-col px-14 pt-3">
          <CreateProjectBanner onClick={onCreateProject} />

          <div className="mt-9">
            <ProjectsToolbar />
          </div>
        </main>
      </div>
    </div>
  );
}
