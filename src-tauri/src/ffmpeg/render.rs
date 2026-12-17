use tokio::process::Command;
use uuid::Uuid;

use crate::domain::{EditorProject, ExportSettings};
use crate::error::{AppError, AppResult};
use crate::ffmpeg::filter_graph::build_export_args;

pub async fn execute_export(
    project: &EditorProject,
    settings: &ExportSettings,
) -> AppResult<String> {
    if project.assets.is_empty() {
        return Err(AppError::InvalidInput(
            "Cannot export an empty project".to_string(),
        ));
    }

    let job_id = Uuid::new_v4().to_string();
    let args = build_export_args(project, settings);

    let output = Command::new("ffmpeg")
        .args(&args)
        .output()
        .await
        .map_err(|e| AppError::Ffmpeg(format!("Failed to launch ffmpeg: {e}")))?;

    if !output.status.success() {
        let stderr = String::from_utf8_lossy(&output.stderr);
        return Err(AppError::Ffmpeg(format!("Export failed: {stderr}")));
    }

    Ok(job_id)
}
