// src/components/Loader.jsx
import React from "react";

// Loader circle
function LoaderItem({ size = "md" }) {
  const sizes = {
    xl: "w-10 h-10 border-4",
    lg: "w-8 h-8 border-3",
    md: "w-6 h-6 border-2",
    sm: "w-5 h-5 border-2",
    xs: "w-4 h-4 border-2",
  };

  return (
    <div
      className={`${sizes[size]} border-blue-500 border-t-transparent rounded-full animate-spin`}
    ></div>
  );
}

export default function Loader() {
  const sizeList = ["xl", "lg", "md", "sm", "xs"];

  return (
    <section className="p-6 bg-white shadow-md rounded-2xl border border-gray-200 mb-6">
      <h2 className="text-[40px] leading-[48px] font-semibold mb-4 text-gray-800">
        Loader
      </h2>

      <div className="border-2 border-dashed border-purple-300 rounded-xl p-4 flex items-center gap-4">
        {sizeList.map((s) => (
          <LoaderItem key={s} size={s} />
        ))}
      </div>
    </section>
  );
}
