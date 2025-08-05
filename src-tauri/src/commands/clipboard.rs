/**
 * 剪贴板相关的 Tauri 命令
 */
use tauri::State;
use crate::{
    database::Database,
    services::ClipboardService,
};

/// 读取剪贴板文本
#[tauri::command]
pub fn get_clipboard_text() -> Result<String, String> {
    ClipboardService::read_text()
        .map_err(|e| e.to_string())
}

/// 写入剪贴板文本并保存到历史记录
#[tauri::command]
pub fn set_clipboard_text(text: String, db: State<Database>) -> Result<(), String> {
    // 写入剪贴板
    ClipboardService::write_text(text.clone())
        .map_err(|e| e.to_string())?;
    
    // 保存到数据库
    ClipboardService::save_to_database(text, &db)
        .map_err(|e| e.to_string())
} 