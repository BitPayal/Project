// src/components/Badge.jsx
import React from "react";
import { Star, X } from "lucide-react";
import { GiantButton, OutlineButton } from "./Buttons";

const variants = {
  default: {
    solid: "bg-indigo-500 text-white",
    outline: "border border-indigo-500 text-indigo-500",
  },
  success: {
    solid: "bg-green-500 text-white",
    outline: "border border-green-500 text-green-500",
  },
  info: {
    solid: "bg-blue-500 text-white",
    outline: "border border-blue-500 text-blue-500",
  },
  warning: {
    solid: "bg-yellow-500 text-white",
    outline: "border border-yellow-500 text-yellow-500",
  },
  error: {
    solid: "bg-red-500 text-white",
    outline: "border border-red-500 text-red-500",
  },
};

const baseStyles = "inline-flex items-center gap-2 px-3 py-1 rounded-lg text-sm";

function BadgeItem({ variant, type = "badge", mode = "solid", onClose }) {
  const v = variants[variant];

  const applied =
    mode === "solid"
      ? v.solid
      : v.outline;

  if (type === "icon") {
    return (
      <span className={`${applied} ${baseStyles}`}>
        <Star className="w-4 h-4" />
      </span>
    );
  }

  if (type === "chip") {
    return (
      <span className={`${applied} ${baseStyles}`}>
        <Star className="w-4 h-4" />
        Badge
        <button onClick={onClose}>
          <X className="w-4 h-4" />
        </button>
      </span>
    );
  }

  // badge
  return (
    <span className={`${applied} ${baseStyles}`}>
      <Star className="w-4 h-4" />
      Badge
    </span>
  );
}

export default function Badge() {
  const variantsList = ["default", "success", "info", "warning", "error"];

  return (
    <div className="p-8 space-y-10">
      <h1 className="text-3xl font-bold">Badge & Chip</h1>

      {/* Medium Row Layout */}
      <div>
        <h2 className="text-xl font-semibold mb-4">Medium</h2>
        {variantsList.map((v) => (
          <div key={v} className="flex gap-6 mb-3">
            {/* Filled (GiantButton wrapper) */}
            <GiantButton>
              <BadgeItem variant={v} type="badge" mode="solid" />
            </GiantButton>
            <GiantButton>
              <BadgeItem variant={v} type="chip" mode="solid" />
            </GiantButton>
            <GiantButton>
              <BadgeItem variant={v} type="icon" mode="solid" />
            </GiantButton>

            {/* Outlined (OutlineButton wrapper) */}
            <OutlineButton>
              <BadgeItem variant={v} type="badge" mode="outline" />
            </OutlineButton>
            <OutlineButton>
              <BadgeItem variant={v} type="chip" mode="outline" />
            </OutlineButton>
            <OutlineButton>
              <BadgeItem variant={v} type="icon" mode="outline" />
            </OutlineButton>
          </div>
        ))}
      </div>
    </div>
  );
}
