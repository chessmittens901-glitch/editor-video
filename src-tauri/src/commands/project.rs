use std::fs;
use std::path::PathBuf;

use tauri::{AppHandle, Manager, State};

use crate::domain::EditorProject;
use crate::error::{AppError, AppResult};
use crate::state::AppState;

fn projects_dir(app: &AppHandle) -> AppResult<PathBuf> {
    let dir = app
        .path()
        .app_data_dir()
        .map_err(|e| AppError::InvalidInput(format!("Cannot resolve app data dir: {e}")))?
        .join("projects");
    if !dir.exists() {
        fs::create_dir_all(&dir)?;
    }
    Ok(dir)
}

fn persist_project_to_disk(app: &AppHandle, project: &EditorProject) -> AppResult<()> {
    let path = projects_dir(app)?.join(format!("{}.json", project.id));
    let json = serde_json::to_string_pretty(project)
        .map_err(|e| AppError::InvalidInput(format!("Serialize error: {e}")))?;
    fs::write(path, json)?;
    Ok(())
}

#[tauri::command]
pub async fn create_project(
    name: String,
    app: AppHandle,
    state: State<'_, AppState>,
) -> AppResult<EditorProject> {
    let project = EditorProject::new(name);
    persist_project_to_disk(&app, &project)?;
    let mut guard = state.project.write().await;
    *guard = Some(project.clone());
    Ok(project)
}

#[tauri::command]
pub async fn save_project(
    project: EditorProject,
    app: AppHandle,
    state: State<'_, AppState>,
) -> AppResult<()> {
    persist_project_to_disk(&app, &project)?;
    let mut guard = state.project.write().await;
    *guard = Some(project);
    Ok(())
}

#[tauri::command]
pub async fn list_projects(app: AppHandle) -> AppResult<Vec<EditorProject>> {
    let dir = projects_dir(&app)?;
    let mut items = Vec::new();

    for entry in fs::read_dir(dir)? {
        let entry = entry?;
        let path = entry.path();
        if path.extension().and_then(|e| e.to_str()) != Some("json") {
            continue;
        }
        if let Ok(raw) = fs::read_to_string(&path) {
            if let Ok(project) = serde_json::from_str::<EditorProject>(&raw) {
                items.push(project);
            }
        }
    }

    Ok(items)
}

#[tauri::command]
pub async fn delete_project(project_id: String, app: AppHandle) -> AppResult<()> {
    let path = projects_dir(&app)?.join(format!("{project_id}.json"));
    if path.exists() {
        fs::remove_file(path)?;
    }
    Ok(())
}

#[tauri::command]
pub async fn get_project(state: State<'_, AppState>) -> AppResult<Option<EditorProject>> {
    let guard = state.project.read().await;
    Ok(guard.clone())
}
