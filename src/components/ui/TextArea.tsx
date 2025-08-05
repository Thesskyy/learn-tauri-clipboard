/**
 * 文本输入组件
 */
import React from "react";

interface TextAreaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
}

export function TextArea({ label, className = "", ...props }: TextAreaProps) {
  return (
    <div className="mb-8">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-2">
          {label}
        </label>
      )}
      <textarea
        className={`
          w-full px-0 py-3 border-0 border-b border-gray-200 
          focus:border-gray-900 focus:outline-none resize-none 
          transition-colors duration-300 text-gray-900 
          placeholder-gray-400 bg-transparent
          ${className}
        `}
        {...props}
      />
    </div>
  );
}
