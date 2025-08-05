/**
 * 应用常量定义
 */

// UI 常量
export const UI_CONSTANTS = {
  MAX_PREVIEW_LENGTH: 80,
  MAX_HISTORY_HEIGHT: 288, // 72 * 4
  ANIMATION_DURATION: 300,
} as const;

// 图标映射
export const ICON_MAPPING = {
  TEXT: "i-carbon-text-creation",
  IMAGE: "i-carbon-image",
  RICH_TEXT: "i-carbon-text-annotation-toggle",
  DEFAULT: "i-carbon-document",
  DOWNLOAD: "i-carbon-download",
  SAVE: "i-carbon-save",
} as const;

// 时间格式
export const TIME_FORMAT_OPTIONS = {
  month: "2-digit" as const,
  day: "2-digit" as const,
  hour: "2-digit" as const,
  minute: "2-digit" as const,
} as const;
