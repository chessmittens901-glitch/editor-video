use tauri::State;

use crate::domain::MediaAsset;
use crate::error::{AppError, AppResult};
use crate::ffmpeg::probe::{check_installation, probe_media, FfmpegStatus};
use crate::state::AppState;

#[tauri::command]
pub async fn check_ffmpeg() -> AppResult<FfmpegStatus> {
    Ok(check_installation().await)
}

#[tauri::command]
pub async fn import_media(
    path: String,
    state: State<'_, AppState>,
) -> AppResult<MediaAsset> {
    let asset = probe_media(&path).await?;
    let mut guard = state.project.write().await;
    let project = guard.as_mut().ok_or(AppError::NoActiveProject)?;
    project.assets.push(asset.clone());
    Ok(asset)
}
