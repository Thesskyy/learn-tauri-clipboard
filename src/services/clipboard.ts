/**
 * 剪贴板服务层
 * 负责与 Tauri 后端的交互
 */
import { invoke } from "@tauri-apps/api/core";
import type { Clip } from "../types/clipboard";

/**
 * 读取剪贴板文本
 */
export async function readClipboardText(): Promise<string> {
  return invoke<string>("get_clipboard_text");
}

/**
 * 写入剪贴板文本
 */
export async function writeClipboardText(text: string): Promise<void> {
  return invoke("set_clipboard_text", { text });
}

/**
 * 获取剪贴板历史记录
 */
export async function fetchClipboardHistory(): Promise<Clip[]> {
  return invoke<Clip[]>("get_history");
}
