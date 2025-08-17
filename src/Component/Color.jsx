// src/Component/Color.jsx
import React from "react";
import { ArrowRight } from "lucide-react";

// Tailwind color scale mapping (Primary)
const primaryShades = [
  { shade: 900, bg: "bg-blue-900", text: "text-white" },
  { shade: 800, bg: "bg-blue-800", text: "text-white" },
  { shade: 700, bg: "bg-blue-700", text: "text-white" },
  { shade: 600, bg: "bg-blue-600", text: "text-white" },
  { shade: 500, bg: "bg-blue-500", text: "text-white" },
  { shade: 400, bg: "bg-blue-400", text: "text-black" },
  { shade: 300, bg: "bg-blue-300", text: "text-black" },
  { shade: 200, bg: "bg-blue-200", text: "text-black" },
  { shade: 100, bg: "bg-blue-100", text: "text-black" },
  { shade: 50,  bg: "bg-blue-50",  text: "text-black" },
];

export default function Color() {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
      {primaryShades.map(({ shade, bg, text }) => (
        <button
          key={shade}
          className={`${bg} ${text} px-4 py-3 rounded-xl font-semibold flex items-center justify-between gap-2`}
        >
          {shade}
          <ArrowRight size={18} />
        </button>
      ))}
    </div>
  );
}
