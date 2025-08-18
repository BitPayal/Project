import React from "react";
import { ArrowLeft, ArrowRight, ArrowUp } from "lucide-react";

export default function Button({
  children,
  disabled,
  className = "",
  variant = "filled", // default is filled
  ...props
}) {
  let baseClasses = [
    "transition-colors duration-200 ease-in-out",
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-400",
    className,
  ];

  if (variant === "filled") {
    baseClasses.push(
      "font-semibold text-[18px] leading-[24px]",
      "px-5 py-3 rounded-xl inline-flex items-center justify-center gap-2",
      "bg-blue-500 text-white",
      "hover:bg-blue-700",
      "active:bg-blue-800",
      "disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed"
    );
  }

  if (variant === "outline") {
    baseClasses.push(
      "font-semibold text-[18px] leading-[24px]",
      "px-4 py-3 rounded-xl inline-flex items-center justify-center gap-2",
      "border border-blue-500 text-blue-600",
      "hover:bg-blue-50",
      "active:bg-blue-200",
      "disabled:bg-gray-100 disabled:text-gray-400 disabled:border-gray-300 disabled:cursor-not-allowed"
    );
  }

  if (variant === "icon") {
    baseClasses.push(
      "p-3 rounded-xl border border-blue-500 text-blue-600",
      "hover:bg-blue-50",
      "active:bg-blue-200",
      "disabled:bg-gray-100 disabled:text-gray-400 disabled:border-gray-300 disabled:cursor-not-allowed"
    );
  }

  return (
    <button disabled={disabled} {...props} className={baseClasses.join(" ")}>
      {variant === "filled" && <ArrowLeft size={20} />}
      {children}
      {variant === "filled" && <ArrowRight size={20} />}
      {variant === "icon" && <ArrowUp size={20} />}
    </button>
  );
}
