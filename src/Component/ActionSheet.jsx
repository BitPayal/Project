// src/components/ActionSheet.jsx
import React from "react";

const ActionSheet = ({ actions = [], onCancel, title }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-end justify-center z-50">
      <div className="w-full max-w-md bg-white rounded-t-2xl shadow-lg overflow-hidden">
        
        {/* Optional title */}
        {title && (
          <div className="px-4 py-3 border-b text-center text-gray-700 font-medium">
            {title}
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col">
          {actions.map((action, idx) => (
            <button
              key={idx}
              onClick={action.onClick}
              className="w-full px-4 py-3 text-blue-600 hover:bg-gray-100 transition text-center"
            >
              {action.label}
            </button>
          ))}
        </div>

        {/* Cancel button */}
        <div className="border-t">
          <button
            onClick={onCancel}
            className="w-full px-4 py-3 text-red-500 font-medium hover:bg-gray-100 transition text-center"
          >
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default ActionSheet;
