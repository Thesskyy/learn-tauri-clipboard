/**
 * Tauri 命令模块
 */
pub mod clipboard;
pub mod history;

pub use clipboard::{get_clipboard_text, set_clipboard_text};
pub use history::get_history; 