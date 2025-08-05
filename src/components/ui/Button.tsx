/**
 * 基础按钮组件
 */
import React from "react";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  size?: "sm" | "md" | "lg";
  icon?: string;
  children: React.ReactNode;
}

const buttonVariants = {
  primary: "bg-gray-900 hover:bg-gray-800 text-white",
  secondary:
    "bg-white border border-gray-300 hover:border-gray-900 text-gray-900",
};

const buttonSizes = {
  sm: "py-2 px-4 text-sm",
  md: "py-3 px-6",
  lg: "py-4 px-8 text-lg",
};

export function Button({
  variant = "secondary",
  size = "md",
  icon,
  children,
  className = "",
  ...props
}: ButtonProps) {
  return (
    <button
      className={`
        font-light transition-colors duration-300 flex items-center justify-center gap-2
        ${buttonVariants[variant]}
        ${buttonSizes[size]}
        ${className}
      `}
      {...props}
    >
      {icon && <div className={`${icon} text-sm`} />}
      {children}
    </button>
  );
}
