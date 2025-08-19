// src/components/ActionSheet.jsx
import React from "react";
import { cn } from "@/lib/utils";

function ActionSheet({
  title,
  description,
  actions = [],
  onCancel,
  className,
}) {
  return (
    <div
      className={cn(
        "w-full max-w-sm bg-white rounded-xl border shadow-sm flex flex-col overflow-hidden",
        className
      )}
    >
      {/* Title + Description */}
      {title && (
        <div className="p-4 border-b text-center">
          <h3 className="text-sm font-semibold">{title}</h3>
          {description && (
            <p className="text-xs text-gray-500 mt-1">{description}</p>
          )}
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-col divide-y">
        {actions.map((action, idx) => (
          <button
            key={idx}
            onClick={action.onClick}
            className="w-full px-4 py-3 text-sm font-medium text-indigo-600 hover:bg-indigo-50"
          >
            {action.label}
          </button>
        ))}
      </div>

      {/* Cancel button */}
      <div className="border-t">
        <button
          onClick={onCancel}
          className="w-full px-4 py-3 text-sm font-medium text-white bg-indigo-500 rounded-b-xl hover:bg-indigo-600"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}

export default ActionSheet;
