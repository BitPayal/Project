import React from "react";

export default function Avatar({
  size = "md",
  src,
  text,
  icon,
  showStatus = true,
  color = "primary",   // renamed from variant → to be consistent with Button
  variant = "image",   // image | letter | icon
}) {
  const sizes = {
    xl: "w-20 h-20 text-3xl",
    lg: "w-16 h-16 text-2xl",
    md: "w-12 h-12 text-xl",
    sm: "w-9 h-9 text-lg",
    xs: "w-7 h-7 text-sm",
  };

  const colors = {
    primary: "bg-blue-500 text-white",
    secondary: "bg-gray-500 text-white",
    success: "bg-green-500 text-white",
    danger: "bg-red-500 text-white",
  };

  // ✅ handle variant internally
  const renderContent = () => {
    if (variant === "image" && src) {
      return (
        <img
          src={src}
          alt="avatar"
          className={`${sizes[size]} rounded-full object-cover bg-gray-200`}
        />
      );
    }
    if (variant === "letter" && text) {
      return (
        <div
          className={`${sizes[size]} rounded-full ${colors[color]} flex items-center justify-center font-semibold`}
        >
          {text}
        </div>
      );
    }
    if (variant === "icon" && icon) {
      return (
        <div
          className={`${sizes[size]} rounded-full ${colors[color]} flex items-center justify-center`}
        >
          {icon}
        </div>
      );
    }
    return null;
  };

  return (
    <div className="relative inline-flex items-center justify-center">
      {renderContent()}

      {showStatus && (
        <span
          className={`absolute bottom-0 right-0 block rounded-full bg-green-500 ring-2 ring-white ${
            size === "xl"
              ? "w-4 h-4"
              : size === "lg"
              ? "w-3.5 h-3.5"
              : size === "md"
              ? "w-3 h-3"
              : size === "sm"
              ? "w-2.5 h-2.5"
              : "w-2 h-2"
          }`}
        />
      )}
    </div>
  );
}
