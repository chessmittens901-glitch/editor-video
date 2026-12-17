use tokio::sync::RwLock;

use crate::domain::EditorProject;

#[derive(Default)]
pub struct AppState {
    pub project: RwLock<Option<EditorProject>>,
}
