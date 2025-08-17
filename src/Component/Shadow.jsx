// src/components/Shadow.jsx
import React from "react";

const shadows = [
  { label: "100", class: "shadow-sm" },
  { label: "200", class: "shadow" },
  { label: "300", class: "shadow-md" },
  { label: "400", class: "shadow-lg" },
  { label: "500", class: "shadow-xl" },
  { label: "600", class: "shadow-2xl" },
  { label: "700", class: "shadow-[0_10px_25px_rgba(0,0,0,0.25)]" }, // custom
  { label: "800", class: "shadow-[0_12px_30px_rgba(0,0,0,0.35)]" }, // custom
];

export default function Shadow() {
  return (
    <section >

      <div className="flex gap-6 bg-gray-50 p-6 rounded-xl overflow-x-auto">
        {shadows.map((s) => (
          <div
            key={s.label}
            className={`w-16 h-16 rounded-lg flex items-center justify-center bg-white ${s.class}`}
          >
            <span className="text-sm font-medium text-gray-600">{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
