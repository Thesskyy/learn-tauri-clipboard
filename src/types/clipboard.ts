/**
 * 剪贴板内容类型枚举
 */
export enum ClipType {
  Text = "text",
  Image = "image",
  RichText = "rich_text",
}

/**
 * 剪贴板内容联合类型
 */
export type ClipContent =
  | { type: ClipType.Text; data: string }
  | { type: ClipType.Image; data: string; filename?: string; size?: number }
  | { type: ClipType.RichText; data: string; html: string };

/**
 * 剪贴板历史记录项
 */
export interface Clip {
  id: number;
  content: ClipContent;
  created_at: string;
}

/**
 * 剪贴板状态接口
 */
export interface ClipboardState {
  text: string;
  clips: Clip[];
  setText: (text: string) => void;
  refresh: () => Promise<void>;
  read: () => Promise<void>;
  write: () => Promise<void>;
}
