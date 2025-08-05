/**
 * 剪贴板自定义 Hook
 */
import { useEffect } from "react";
import { useClip } from "../store/useClip";

/**
 * 剪贴板操作 Hook
 */
export function useClipboard() {
  const { text, clips, setText, refresh, read, write } = useClip();

  // 组件挂载时刷新历史记录
  useEffect(() => {
    refresh();
  }, [refresh]);

  return {
    text,
    clips,
    setText,
    read,
    write,
  };
}
