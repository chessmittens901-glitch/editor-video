import { CreateProjectBanner } from "@/components/home/CreateProjectBanner";
import { ProjectCard } from "@/components/home/ProjectCard";
import { ProjectsToolbar } from "@/components/home/ProjectsToolbar";
import { Sidebar } from "@/components/home/Sidebar";
import { TitleBar } from "@/components/home/TitleBar";
import type { EditorProject } from "@/types";

interface HomeMenuProps {
  projects: EditorProject[];
  onCreateProject: () => void;
  onOpenProject: (projectId: string) => void;
  onDuplicateProject: (projectId: string) => void;
  onRenameProject: (projectId: string) => void;
  onDeleteProject: (projectId: string) => void;
}

export function HomeMenu({
  projects,
  onCreateProject,
  onOpenProject,
  onDuplicateProject,
  onRenameProject,
  onDeleteProject,
}: HomeMenuProps) {
  return (
    <div className="flex h-screen w-screen select-none overflow-hidden bg-[#111113] text-white">
      <Sidebar activeTab="home" />

      <div className="flex min-w-0 flex-1 flex-col">
        <TitleBar />

        <main className="flex flex-1 flex-col overflow-y-auto px-14 pt-3 pb-8">
          <CreateProjectBanner onClick={onCreateProject} />

          <div className="mt-9">
            <ProjectsToolbar />
          </div>

          {projects.length > 0 && (
            <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
              {projects.map((project) => (
                <ProjectCard
                  key={project.id}
                  project={project}
                  onOpen={onOpenProject}
                  onDuplicate={onDuplicateProject}
                  onRename={onRenameProject}
                  onDelete={onDeleteProject}
                />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
