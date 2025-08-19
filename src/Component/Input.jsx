import React, { useState } from "react";
import { WarningCircle } from "iconoir-react"; // replacing AlertCircle (lucide)

function Input({
  label = "",
  name,
  type = "text",
  value,
  onChange,
  placeholder = "",
  helperText = "",
  error = "",
  leftIcon = null,
  rightIcon = null,
  disabled = false,
  fullWidth = true,
  size = "md", // sm | md | lg
  className = "",
  ...props
}) {
  const [isFocused, setIsFocused] = useState(false);

  // Variants for sizes
  const sizes = {
    sm: "px-2 py-1 text-sm rounded-md",
    md: "px-3 py-2 text-base rounded-lg",
    lg: "px-4 py-3 text-lg rounded-xl",
  };

  // Base styles
  const baseClasses = `
    flex items-center gap-2 border
    transition-all duration-200
    bg-white focus-within:ring-2
    ${fullWidth ? "w-full" : ""}
    ${sizes[size]}
    ${disabled ? "bg-gray-100 cursor-not-allowed" : ""}
    ${
      error
        ? "border-red-500 focus-within:ring-red-300"
        : isFocused
        ? "border-blue-500 focus-within:ring-blue-200"
        : "border-gray-300 hover:border-gray-500"
    }
  `;

  return (
    <div className={`flex flex-col mb-5 ${className}`}>
      {/* Label */}
      {label && (
        <label
          htmlFor={name}
          className="mb-1 text-sm font-medium text-gray-800"
        >
          {label}
        </label>
      )}

      {/* Input wrapper */}
      <div className={baseClasses}>
        {leftIcon && <span className="text-gray-400">{leftIcon}</span>}

        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          placeholder={placeholder}
          disabled={disabled}
          className="flex-1 bg-transparent outline-none text-gray-700 placeholder-gray-400"
          {...props}
        />

        {rightIcon && <span className="text-gray-400">{rightIcon}</span>}
      </div>

      {/* Helper or Error */}
      {error ? (
        <p className="mt-1 text-sm text-red-500 flex items-center gap-1">
          <WarningCircle width={16} height={16} /> {error}
        </p>
      ) : helperText ? (
        <p
          className={`mt-1 text-sm ${
            isFocused ? "text-blue-500" : "text-gray-400"
          }`}
        >
          {helperText}
        </p>
      ) : null}
    </div>
  );
}

export default Input;
