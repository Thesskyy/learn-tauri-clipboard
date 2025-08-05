/**
 * 历史记录相关的 Tauri 命令
 */
use tauri::State;
use crate::{
    database::Database,
    services::ClipboardService,
    models::ClipItem,
};

/// 获取剪贴板历史记录
#[tauri::command]
pub fn get_history(db: State<Database>) -> Result<Vec<ClipItem>, String> {
    ClipboardService::get_history(&db)
        .map_err(|e| e.to_string())
} 