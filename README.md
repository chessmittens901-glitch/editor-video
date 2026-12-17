# Editor Video (Rust + Tauri + FFmpeg)

Modular desktop video editor built with **Rust**, **Tauri v2**, **React**, **TypeScript**, **Tailwind CSS**, and **FFmpeg**.

## Architecture

- `src/` — Modular React + TypeScript + Tailwind CSS frontend (`types`, `services`, `hooks`, `components`)
- `src-tauri/src/` — Modular Rust backend:
  - `domain/` — Core models (`Project`, `Timeline`, `Track`, `Clip`, `MediaAsset`, `ExportPreset`)
  - `ffmpeg/` — FFmpeg/FFprobe execution, probing, thumbnail extraction, filter-graph builder, and render pipeline
  - `commands/` — Tauri IPC command handlers
  - `state.rs` — Thread-safe application state
  - `error.rs` — Structured IPC error handling
- `.github/workflows/build.yml` — Automated CI build with Rust & npm dependency caching and release artifact upload.

## GitHub Repository

Configured for [`chessmittens901-glitch`](https://github.com/chessmittens901-glitch).
