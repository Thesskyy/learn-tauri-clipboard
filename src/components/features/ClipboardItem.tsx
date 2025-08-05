/**
 * 剪贴板历史记录项组件
 */
import React from "react";
import type { Clip } from "../../types/clipboard";
import {
  getContentPreview,
  getTextContent,
  getContentIcon,
  formatTime,
  truncateText,
} from "../../utils/clipboard";
import { UI_CONSTANTS } from "../../constants";

interface ClipboardItemProps {
  clip: Clip;
  onSelect: (text: string) => void;
}

export function ClipboardItem({ clip, onSelect }: ClipboardItemProps) {
  const preview = getContentPreview(clip.content);
  const textContent = getTextContent(clip.content);
  const iconClass = getContentIcon(clip.content);
  const truncatedPreview = truncateText(
    preview,
    UI_CONSTANTS.MAX_PREVIEW_LENGTH
  );

  return (
    <div
      className="p-4 cursor-pointer hover:bg-gray-50 transition-colors duration-200 border-l-2 border-transparent hover:border-gray-300"
      onClick={() => onSelect(textContent)}
    >
      <div className="flex items-start gap-3 mb-2">
        <div
          className={`${iconClass} text-gray-400 mt-0.5 text-sm flex-shrink-0`}
        />
        <div className="text-gray-900 text-sm leading-relaxed flex-1">
          {truncatedPreview}
        </div>
      </div>
      <div className="text-xs text-gray-400 font-mono flex items-center justify-between">
        <span>{formatTime(clip.created_at)}</span>
        <span className="text-gray-300 uppercase text-xs">
          {clip.content.type}
        </span>
      </div>
    </div>
  );
}
