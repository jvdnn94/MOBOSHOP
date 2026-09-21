// src/components/button/Button.tsx

import { ButtonHTMLAttributes, ReactNode } from "react";

type ButtonVariant =
  | "primary"
  | "secondary"
  | "success"
  | "danger"
  | "warning"
  | "shopcol";

type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
}

export default function Button({
  children,
  variant = "primary",
  size = "md",
  className = "",
  ...props
}: ButtonProps) {
  const variants = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white focus:ring-4 focus:ring-blue-300",
    secondary: "bg-gray-600 hover:bg-gray-700 text-white focus:ring-4 focus:ring-gray-300",
    success: "bg-green-600 hover:bg-green-700 text-white focus:ring-4 focus:ring-green-300",
    danger: "bg-red-600 hover:bg-red-700 text-white focus:ring-4 focus:ring-red-300",
    warning: "bg-yellow-500 hover:bg-yellow-600 text-black focus:ring-4 focus:ring-yellow-300",
    shopcol: "bg-black hover:bg-gray-900 text-yellow-400 font-bold shadow-lg hover:shadow-yellow-500/30 focus:ring-4 focus:ring-yellow-400/30",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button
      className={`
        font-medium rounded-xl transition-all duration-300 
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `.trim()}
      {...props}
    >
      {children}
    </button>
  );
}