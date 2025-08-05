// Prevents the Windows release版弹出额外控制台窗口
#![cfg_attr(not(debug_assertions), windows_subsystem = "windows")]

/**
 * 剪贴板助手应用入口点
 */

use clipboard_lib::run;

fn main() {
    run();
}
