// src/components/Progress.jsx
import React from "react";

function ProgressBar({ value }) {
  return (
    <div className="flex items-center gap-2 w-full">
      {/* Label Left */}
      <span className="text-xs text-gray-500 w-6">{value}%</span>
      {/* Bar */}
      <div className="flex-1 bg-gray-200 rounded-full h-2">
        <div
          className="bg-blue-500 h-2 rounded-full transition-all"
          style={{ width: `${value}%` }}
        ></div>
      </div>
      {/* Label Right */}
      <span className="text-xs text-gray-500 w-6 text-right">{value}%</span>
    </div>
  );
}

export default function Progress() {
  const values = [0, 20, 40, 60, 80, 100];

  return (
    <section className="p-6 bg-white shadow-md rounded-2xl border border-gray-200 mb-6">
      <h2 className="text-[40px] leading-[48px] font-semibold mb-4 text-gray-800">
        Progress Bar
      </h2>

      <div className="border-2 border-dashed border-purple-300 rounded-xl p-4 grid grid-cols-2 gap-6">
        {/* Left Column */}
        <div className="space-y-3">
          {values.map((v) => (
            <ProgressBar key={`left-${v}`} value={v} />
          ))}
        </div>

        {/* Right Column */}
        <div className="space-y-3">
          {values.map((v) => (
            <ProgressBar key={`right-${v}`} value={v} />
          ))}
        </div>
      </div>
    </section>
  );
}
