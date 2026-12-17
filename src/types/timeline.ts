export type TrackKind = "video" | "audio";

export interface TimelineClip {
  id: string;
  assetId: string;
  trackId: string;
  name: string;
  startMs: number;
  durationMs: number;
  inPointMs: number;
  outPointMs: number;
  volume: number;
  speed: number;
}

export interface TimelineTrack {
  id: string;
  name: string;
  kind: TrackKind;
  muted: boolean;
  locked: boolean;
  clips: TimelineClip[];
}
