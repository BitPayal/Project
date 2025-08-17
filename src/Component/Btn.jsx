// src/components/Btn.jsx
import React from "react";

// const baseClasses =
//   "px-4 py-2 rounded-xl font-medium text-sm transition-all focus:outline-none focus:ring-2 focus:ring-offset-2";

// const variants = {
//   primary: "bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500",
//   secondary:
//     "bg-gray-200 text-gray-800 hover:bg-gray-300 focus:ring-gray-400",
//   danger: "bg-red-600 text-white hover:bg-red-700 focus:ring-red-500",
//   success: "bg-green-600 text-white hover:bg-green-700 focus:ring-green-500",
//   outline:
//     "border border-gray-300 text-gray-800 hover:bg-gray-100 focus:ring-gray-400",
// };
// src/components/Btn.jsx

// helper to merge classNames safely
const cn = (...classes) => classes.filter(Boolean).join(" ");

export default function Btn({
  children,
  intent = "primary", // primary | secondary | pink | success | warning | danger | sky
  variant = "solid",   // solid | outline | ghost
  rounded,
  noRounded,
  className = "",
  ...props
}) {
  const intents = {
    primary: {
      solid: "bg-blue-600 text-white hover:opacity-90",
      outline: "border border-blue-500 text-blue-600 hover:bg-blue-50",
      ghost: "text-gray-900 bg-white border border-gray-200 hover:bg-gray-100",
    },
    secondary: {
      solid: "bg-purple-600 text-white hover:opacity-90",
      outline: "border border-purple-500 text-purple-600 hover:bg-purple-50",
      ghost: "text-gray-900 bg-white border border-gray-200 hover:bg-gray-100",
    },
    pink: {
      solid: "bg-pink-600 text-white hover:opacity-90",
      outline: "border border-pink-500 text-pink-600 hover:bg-pink-50",
      ghost: "text-gray-900 bg-white border border-gray-200 hover:bg-gray-100",
    },
    success: {
      solid: "bg-green-600 text-white hover:opacity-90",
      outline: "border border-green-500 text-green-600 hover:bg-green-50",
      ghost: "text-gray-900 bg-white border border-gray-200 hover:bg-gray-100",
    },
    warning: {
      solid: "bg-yellow-500 text-white hover:opacity-90",
      outline: "border border-yellow-400 text-yellow-600 hover:bg-yellow-50",
      ghost: "text-gray-900 bg-white border border-gray-200 hover:bg-gray-100",
    },
    danger: {
      solid: "bg-red-600 text-white hover:opacity-90",
      outline: "border border-red-500 text-red-600 hover:bg-red-50",
      ghost: "text-gray-900 bg-white border border-gray-200 hover:bg-gray-100",
    },
    sky: {
      solid: "bg-sky-600 text-white hover:opacity-90",
      outline: "border border-sky-500 text-sky-600 hover:bg-sky-50",
      ghost: "text-gray-900 bg-white border border-gray-200 hover:bg-gray-100",
    },
  };

  const base =
    "px-4 py-2 text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-black transition disabled:opacity-60 disabled:cursor-not-allowed";

  const rounding = noRounded
    ? "rounded-none"
    : rounded === "l"
    ? "rounded-l-lg"
    : rounded === "r"
    ? "rounded-r-lg"
    : rounded === "t"
    ? "rounded-t-lg"
    : rounded === "b"
    ? "rounded-b-lg"
    : "rounded-lg";

  // fallback if wrong intent/variant is passed
  const styles =
    intents[intent]?.[variant] || intents.primary.solid;

  return (
    <button
      className={cn(base, rounding, styles, className)}
      {...props}
    >
      {children}
    </button>
  );
}
