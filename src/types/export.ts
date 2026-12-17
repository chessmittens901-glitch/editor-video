export type ExportContainer = "mp4" | "mkv" | "webm" | "mov";
export type VideoCodec = "libx264" | "libx265" | "libvpx-vp9";

export interface ExportSettings {
  outputPath: string;
  container: ExportContainer;
  videoCodec: VideoCodec;
  width: number;
  height: number;
  fps: number;
  crf: number;
  audioBitrateKbps: number;
}

export interface ExportProgress {
  jobId: string;
  percent: number;
  currentFrame: number;
  speed: string;
  status: "queued" | "running" | "completed" | "failed";
  message?: string;
}
