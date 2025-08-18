import React from "react";

export default function Avatar({
  size = "md",
  src,
  text,
  icon,
  showStatus = true,
  variant = "primary",
}) {
  // ✅ size map inside function
  const sizes = {
    xl: "w-20 h-20 text-3xl",
    lg: "w-16 h-16 text-2xl",
    md: "w-12 h-12 text-xl",
    sm: "w-9 h-9 text-lg",
    xs: "w-7 h-7 text-sm",
  };

  // ✅ variants map inside function
  const variants = {
    primary: "bg-blue-500 text-white",
    secondary: "bg-gray-500 text-white",
    success: "bg-green-500 text-white",
    danger: "bg-red-500 text-white",
  };

  return (
    <div className="relative inline-flex items-center justify-center">
      {src ? (
        <img
          src={src}
          alt="avatar"
          className={`${sizes[size]} rounded-full object-cover bg-gray-200`}
        />
      ) : text ? (
        <div
          className={`${sizes[size]} rounded-full ${variants[variant]} flex items-center justify-center font-semibold`}
        >
          {text}
        </div>
      ) : icon ? (
        <div
          className={`${sizes[size]} rounded-full ${variants[variant]} flex items-center justify-center`}
        >
          {icon}
        </div>
      ) : null}

      {/* ✅ Status Indicator */}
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
        ></span>
      )}
    </div>
  );
}
