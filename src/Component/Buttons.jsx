import React from "react";
import { ArrowLeft, ArrowRight, ArrowUp } from "lucide-react";

// FILLED BUTTON (your existing one)
export function GiantButton({ children, disabled, className = "", ...props }) {
  return (
    <button
      disabled={disabled}
      {...props}
      className={[
        // base styles
        "font-semibold text-[18px] leading-[24px]",
        "px-5 py-3 rounded-xl inline-flex items-center justify-center gap-2",
        "transition-colors duration-200 ease-in-out",

        // default (filled)
        "bg-blue-500 text-white",

        // hover
        "hover:bg-blue-700",

        // press
        "active:bg-blue-800",

        // focus
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-400",

        // disabled
        "disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed",

        className,
      ].join(" ")}
    >
      <ArrowLeft size={20} />
      {children}
      <ArrowRight size={20} />
    </button>
  );
}

// OUTLINE BUTTON (new one like in your screenshot)
export function OutlineButton({ children, disabled, className = "", ...props }) {
  return (
    <button
      disabled={disabled}
      {...props}
      className={[
        // base styles
        "font-semibold text-[18px] leading-[24px]",
        "px-4 py-3 rounded-xl inline-flex items-center justify-center gap-2",
        "border border-blue-500 text-blue-600",
        "transition-colors duration-200 ease-in-out",

        // hover
        "hover:bg-blue-50",

        // press
        "active:bg-blue-200",

        // focus
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-400",

        // disabled
        "disabled:bg-gray-100 disabled:text-gray-400 disabled:border-gray-300 disabled:cursor-not-allowed",

        className,
      ].join(" ")}
    >
      {children}
    </button>
  );
}

// SMALL ICON BUTTON (for ArrowUp like in screenshot)
export function IconButton({ disabled, className = "", ...props }) {
  return (
    <button
      disabled={disabled}
      {...props}
      className={[
        "p-3 rounded-xl border border-blue-500 text-blue-600",
        "transition-colors duration-200 ease-in-out",

        // hover
        "hover:bg-blue-50",

        // press
        "active:bg-blue-200",

        // focus
        "focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-blue-400",

        // disabled
        "disabled:bg-gray-100 disabled:text-gray-400 disabled:border-gray-300 disabled:cursor-not-allowed",

        className,
      ].join(" ")}
    >
      <ArrowUp size={20} />
    </button>
  );
}
