import { invoke } from "@tauri-apps/api/core";
import type { EditorProject, ExportSettings, MediaAsset } from "@/types";

export interface FfmpegStatus {
  available: boolean;
  ffmpegVersion: string | null;
  ffprobeVersion: string | null;
}

export const tauriCommands = {
  checkFfmpeg: (): Promise<FfmpegStatus> =>
    invoke<FfmpegStatus>("check_ffmpeg"),

  createProject: (name: string): Promise<EditorProject> =>
    invoke<EditorProject>("create_project", { name }),

  getProject: (): Promise<EditorProject | null> =>
    invoke<EditorProject | null>("get_project"),

  importMedia: (path: string): Promise<MediaAsset> =>
    invoke<MediaAsset>("import_media", { path }),

  startExport: (settings: ExportSettings): Promise<string> =>
    invoke<string>("start_export", { settings }),
};
