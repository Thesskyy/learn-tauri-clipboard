/**
 * 剪贴板历史记录列表组件
 */
//import React from "react";
import type { Clip } from "../../types/clipboard";
import { ClipboardItem } from "./ClipboardItem";
//import { UI_CONSTANTS } from "../../constants";

interface ClipboardHistoryProps {
  clips: Clip[];
  onSelectItem: (text: string) => void;
}

export function ClipboardHistory({
  clips,
  onSelectItem,
}: ClipboardHistoryProps) {
  if (clips.length === 0) {
    return (
      <div className="py-12 text-center text-gray-400 text-sm">暂无记录</div>
    );
  }

  return (
    <div className="space-y-1">
      {clips.map((clip) => (
        <ClipboardItem key={clip.id} clip={clip} onSelect={onSelectItem} />
      ))}
    </div>
  );
}
