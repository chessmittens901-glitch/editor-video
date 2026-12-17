pub mod commands;
pub mod domain;
pub mod error;
pub mod ffmpeg;
pub mod state;

use state::AppState;

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .manage(AppState::default())
        .invoke_handler(tauri::generate_handler![
            commands::project::create_project,
            commands::project::save_project,
            commands::project::list_projects,
            commands::project::delete_project,
            commands::project::get_project,
            commands::media::check_ffmpeg,
            commands::media::import_media,
            commands::export::start_export,
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
