// src/components/Avatar.jsx
import React from "react";
import { Smile } from "lucide-react";

const sizes = {
  xl: "w-20 h-20 text-3xl",
  lg: "w-16 h-16 text-2xl",
  md: "w-12 h-12 text-xl",
  sm: "w-9 h-9 text-lg",
  xs: "w-7 h-7 text-sm",
};

function AvatarItem({ size = "md", src, text, icon, showStatus = true }) {
  return (
    <div className="relative inline-flex items-center justify-center">
      {src ? (
        <img
          src={src}
          alt="avatar"
          className={`${sizes[size]} rounded-full object-cover bg-gray-200`}
        />
      ) : text ? (
        <div
          className={`${sizes[size]} rounded-full bg-blue-500 text-white flex items-center justify-center font-semibold`}
        >
          {text}
        </div>
      ) : icon ? (
        <div
          className={`${sizes[size]} rounded-full bg-blue-500 text-white flex items-center justify-center`}
        >
          {icon}
        </div>
      ) : null}

      {/* Status Indicator */}
      {showStatus && (
        <span
          className={`absolute bottom-0 right-0 block rounded-full bg-green-500 ring-2 ring-white ${
            size === "xl"
              ? "w-4 h-4"
              : size === "lg"
              ? "w-3.5 h-3.5"
              : size === "md"
              ? "w-3 h-3"
              : size === "sm"
              ? "w-2.5 h-2.5"
              : "w-2 h-2"
          }`}
        ></span>
      )}
    </div>
  );
}

export default function Avatar() {
  const avatarSrc = "https://i.pravatar.cc/150?img=47"; // girl avatar
  const sizeList = ["xl", "lg", "md", "sm", "xs"];

  return (
    <section className="p-6 bg-white shadow-md rounded-2xl border border-gray-200 mb-6">
      <h2 className="text-[40px] leading-[48px] font-semibold mb-4 text-gray-800">
        Avatar
      </h2>

      <div className="border-2 border-dashed border-purple-300 rounded-xl p-4 space-y-6">
        {/* Image Avatars */}
        <div className="flex items-center gap-3">
          {sizeList.map((s) => (
            <AvatarItem key={s} size={s} src={avatarSrc} />
          ))}
        </div>

        {/* Letter Avatars */}
        <div className="flex items-center gap-3">
          {sizeList.map((s) => (
            <AvatarItem key={s} size={s} text="A" />
          ))}
        </div>

        {/* Icon Avatars */}
        <div className="flex items-center gap-3">
          {sizeList.map((s) => (
            <AvatarItem key={s} size={s} icon={<Smile size={20} />} />
          ))}
        </div>
      </div>
    </section>
  );
}
