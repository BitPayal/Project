// src/components/Tooltip.jsx
import React from "react";

function Tooltip({ position = "top", text }) {
  const baseStyle =
    "relative bg-blue-500 text-white text-sm rounded-lg px-3 py-1";

  const arrowStyle = {
    top: "after:content-[''] after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-4 after:border-transparent after:border-t-blue-500",
    bottom:
      "after:content-[''] after:absolute after:bottom-full after:left-1/2 after:-translate-x-1/2 after:border-4 after:border-transparent after:border-b-blue-500",
    left: "after:content-[''] after:absolute after:left-full after:top-1/2 after:-translate-y-1/2 after:border-4 after:border-transparent after:border-l-blue-500",
    right:
      "after:content-[''] after:absolute after:right-full after:top-1/2 after:-translate-y-1/2 after:border-4 after:border-transparent after:border-r-blue-500",
  };

  return <div className={`${baseStyle} ${arrowStyle[position]}`}>{text}</div>;
}

export default function TooltipDemo() {
  const tooltips = [
    { label: "Bottom", position: "bottom" },
    { label: "Top", position: "top" },
    { label: "Left", position: "left" },
    { label: "Right", position: "right" },
  ];

  return (
    <section className="p-6 bg-white shadow-md rounded-2xl border border-gray-200 mb-6">
      <h2 className="text-[40px] leading-[48px] font-semibold mb-4 text-gray-800">
        Tooltip
      </h2>

      <div className="border-2 border-dashed border-purple-300 rounded-xl p-6 flex flex-col gap-4">
        {tooltips.map((item) => (
          <div
            key={item.position}
            className="flex items-center gap-6"
          >
            <span className="text-gray-600 w-14">{item.label}</span>
            <Tooltip position={item.position} text="This is a Tooltip" />
          </div>
        ))}
      </div>
    </section>
  );
}
