import type { MediaAsset } from "./media";
import type { TimelineTrack } from "./timeline";

export interface ProjectSettings {
  width: number;
  height: number;
  fps: number;
  sampleRate: number;
}

export interface EditorProject {
  id: string;
  name: string;
  settings: ProjectSettings;
  assets: MediaAsset[];
  tracks: TimelineTrack[];
}
