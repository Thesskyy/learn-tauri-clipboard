// Prevents additional console window on Windows in release, DO NOT REMOVE!!
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

/**
 * 剪贴板助手库入口点
 */

// 模块声明
pub mod app;
pub mod commands;
pub mod database;
pub mod models;
pub mod services;
pub mod utils;

// 重新导出常用类型
pub use app::AppConfig;
pub use commands::{get_clipboard_text, set_clipboard_text, get_history};
pub use database::Database;
pub use models::{ClipContent, ClipItem};
pub use services::ClipboardService;
pub use utils::{AppError, AppResult};

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    tauri::Builder::default()
        .plugin(tauri_plugin_opener::init())
        .setup(|app| {
            AppConfig::setup_app_state(app)
                .expect("Failed to setup app state");
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            get_clipboard_text,
            set_clipboard_text,
            get_history
        ])
        .run(tauri::generate_context!())
        .expect("error while running tauri application");
}
