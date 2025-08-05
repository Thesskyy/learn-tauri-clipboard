/**
 * 剪贴板工具函数
 */
import type { ClipContent } from "../types/clipboard";
import { ClipType } from "../types/clipboard";
import { ICON_MAPPING, TIME_FORMAT_OPTIONS } from "../constants";

/**
 * 获取内容预览文本
 */
export function getContentPreview(content: ClipContent): string {
  switch (content.type) {
    case ClipType.Text:
      return content.data;
    case ClipType.Image:
      return `[图片] ${content.filename || "未命名图片"}`;
    case ClipType.RichText:
      return content.data; // 显示纯文本版本
    default:
      return "未知类型";
  }
}

/**
 * 获取内容的纯文本（用于编辑）
 */
export function getTextContent(content: ClipContent): string {
  switch (content.type) {
    case ClipType.Text:
      return content.data;
    case ClipType.RichText:
      return content.data;
    case ClipType.Image:
      return `[图片: ${content.filename || "未命名"}]`;
    default:
      return "";
  }
}

/**
 * 获取内容类型图标
 */
export function getContentIcon(content: ClipContent): string {
  switch (content.type) {
    case ClipType.Text:
      return ICON_MAPPING.TEXT;
    case ClipType.Image:
      return ICON_MAPPING.IMAGE;
    case ClipType.RichText:
      return ICON_MAPPING.RICH_TEXT;
    default:
      return ICON_MAPPING.DEFAULT;
  }
}

/**
 * 格式化时间显示
 */
export function formatTime(dateString: string): string {
  return new Date(dateString).toLocaleString("zh-CN", TIME_FORMAT_OPTIONS);
}

/**
 * 截断文本
 */
export function truncateText(text: string, maxLength: number): string {
  return text.length > maxLength ? text.substring(0, maxLength) + "..." : text;
}
