// src/components/ColorButton.jsx
import React from "react";

export default function ColorButton({ color = "blue", onClick }) {
  return (
    <button
      onClick={onClick}
      className={[
        "w-12 h-12 rounded-full transition-transform duration-200",
        "hover:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2",
        `bg-${color}-500 focus:ring-${color}-400`,
      ].join(" ")}
    />
  );
}
