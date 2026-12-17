use tauri::State;

use crate::domain::ExportSettings;
use crate::error::{AppError, AppResult};
use crate::ffmpeg::render::execute_export;
use crate::state::AppState;

#[tauri::command]
pub async fn start_export(
    settings: ExportSettings,
    state: State<'_, AppState>,
) -> AppResult<String> {
    let project = {
        let guard = state.project.read().await;
        guard.clone().ok_or(AppError::NoActiveProject)?
    };

    execute_export(&project, &settings).await
}
