import React from "react";
import { ArrowUp } from "lucide-react";

function Button({
  variant = "filled",   // filled | outline | ghost | icon
  color = "primary",    // primary | secondary | success | danger
  size = "md",
  fullWidth = false,
  leftIcon = null,
  rightIcon = null,
  disabled = false,
  loading = false,
  onClick = () => {},
  className = "",
  children,
  type = "button",
  ...props
}) {
  // Base classes
  const baseClasses = `
    inline-flex items-center justify-center gap-2
    font-medium shadow-sm transition-colors duration-200
    focus:outline-none focus:ring-2 focus:ring-offset-2
    ${fullWidth ? "w-full" : ""}
    ${leftIcon ? "pl-3 pr-2" : ""}
    ${rightIcon ? "pr-3 pl-2" : ""}
    rounded-xl
  `;

  // Color maps
  const colors = {
    primary: {
      filled: `
        bg-primary-500 text-white hover:bg-primary-600 active:bg-primary-700
        focus:ring-primary-500
        disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed
      `,
      outline: `
        border bg-transparent text-primary-600 border-primary-500
        hover:bg-primary-50 active:bg-primary-100
        focus:ring-primary-500
        disabled:bg-gray-100 disabled:text-gray-400 disabled:border-gray-300 disabled:cursor-not-allowed
      `,
      ghost: `
        bg-transparent text-primary-600
        hover:bg-primary-50 active:bg-primary-100
        focus:ring-primary-500
        disabled:text-gray-400 disabled:cursor-not-allowed
      `,
      icon: `
        p-3 border rounded-xl text-primary-600 border-primary-500
        hover:bg-primary-50 active:bg-primary-100
        focus:ring-primary-500
        disabled:bg-gray-100 disabled:text-gray-400 disabled:border-gray-300 disabled:cursor-not-allowed
      `
    },
    secondary: {
      filled: `
        bg-secondary-500 text-white hover:bg-secondary-600 active:bg-secondary-700
        focus:ring-secondary-500
        disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed
      `,
      outline: `
        border bg-transparent text-secondary-600 border-secondary-500
        hover:bg-secondary-50 active:bg-secondary-100
        focus:ring-secondary-500
        disabled:bg-gray-100 disabled:text-gray-400 disabled:border-gray-300 disabled:cursor-not-allowed
      `,
      ghost: `
        bg-transparent text-secondary-600
        hover:bg-secondary-50 active:bg-secondary-100
        focus:ring-secondary-500
        disabled:text-gray-400 disabled:cursor-not-allowed
      `,
      icon: `
        p-3 border rounded-xl text-secondary-600 border-secondary-500
        hover:bg-secondary-50 active:bg-secondary-100
        focus:ring-secondary-500
        disabled:bg-gray-100 disabled:text-gray-400 disabled:border-gray-300 disabled:cursor-not-allowed
      `
    },
    success: {
      filled: `bg-green-500 text-white hover:bg-green-600 active:bg-green-700 focus:ring-green-500 disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed`,
      outline: `border bg-transparent text-green-600 border-green-500 hover:bg-green-50 active:bg-green-100 focus:ring-green-500 disabled:bg-gray-100 disabled:text-gray-400 disabled:border-gray-300 disabled:cursor-not-allowed`,
      ghost: `bg-transparent text-green-600 hover:bg-green-50 active:bg-green-100 focus:ring-green-500 disabled:text-gray-400 disabled:cursor-not-allowed`,
      icon: `p-3 border rounded-xl text-green-600 border-green-500 hover:bg-green-50 active:bg-green-100 focus:ring-green-500 disabled:bg-gray-100 disabled:text-gray-400 disabled:border-gray-300 disabled:cursor-not-allowed`
    },
    danger: {
      filled: `bg-red-500 text-white hover:bg-red-600 active:bg-red-700 focus:ring-red-500 disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed`,
      outline: `border bg-transparent text-red-600 border-red-500 hover:bg-red-50 active:bg-red-100 focus:ring-red-500 disabled:bg-gray-100 disabled:text-gray-400 disabled:border-gray-300 disabled:cursor-not-allowed`,
      ghost: `bg-transparent text-red-600 hover:bg-red-50 active:bg-red-100 focus:ring-red-500 disabled:text-gray-400 disabled:cursor-not-allowed`,
      icon: `p-3 border rounded-xl text-red-600 border-red-500 hover:bg-red-50 active:bg-red-100 focus:ring-red-500 disabled:bg-gray-100 disabled:text-gray-400 disabled:border-gray-300 disabled:cursor-not-allowed`
    }
  };

  // Sizes
  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-5 py-3 text-base",
    lg: "px-6 py-4 text-lg",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`${baseClasses} ${colors[color][variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {leftIcon && <span className="mr-1">{leftIcon}</span>}
      {loading ? "Loading..." : children}
      {rightIcon && <span className="ml-1">{rightIcon}</span>}
      {variant === "icon" && !children && <ArrowUp size={18} />}
    </button>
  );
}

export default Button;
