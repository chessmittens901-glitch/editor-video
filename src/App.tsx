import { HomeMenu } from "@/components/home/HomeMenu";
import { tauriCommands } from "@/services/tauri/commands";

export function App() {
  const handleCreateProject = async () => {
    try {
      await tauriCommands.createProject("Nuevo proyecto");
    } catch {
      // Running outside Tauri runtime
    }
  };

  return <HomeMenu onCreateProject={handleCreateProject} />;
}

export default App;
