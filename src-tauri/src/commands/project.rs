use tauri::State;

use crate::domain::EditorProject;
use crate::error::AppResult;
use crate::state::AppState;

#[tauri::command]
pub async fn create_project(
    name: String,
    state: State<'_, AppState>,
) -> AppResult<EditorProject> {
    let project = EditorProject::new(name);
    let mut guard = state.project.write().await;
    *guard = Some(project.clone());
    Ok(project)
}

#[tauri::command]
pub async fn get_project(state: State<'_, AppState>) -> AppResult<Option<EditorProject>> {
    let guard = state.project.read().await;
    Ok(guard.clone())
}
