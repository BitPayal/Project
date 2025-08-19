import React from "react";

export default function Card({ className = "", title, subtitle, children }) {
  return (
    <div
      className={[
        "p-6 bg-white shadow-md rounded-2xl border border-gray-200",
        className,
      ].join(" ")}
    >
      {title && (
        <h1 className="text-xl font-semibold text-gray-800 mb-2">{title}</h1>
      )}

      {subtitle && (
        <p className="text-sm text-gray-500 mb-4">{subtitle}</p>
      )}

      <div className="flex flex-col gap-4">{children}</div>
    </div>
  );
}
