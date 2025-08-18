// src/components/Action.jsx
import React from "react";

const actions = [
  { label: "Action", color: "text-blue-600" },
  { label: "Action", color: "text-gray-700" },
  { label: "Action", color: "text-red-500" },
];

const Action = () => {
  return (
    <div className=" inset-0 flex items-end justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Action Sheet */}
        <div className="bg-white rounded-2xl overflow-hidden shadow-lg">
          {actions.map((action, idx) => (
            <button
              key={idx}
              className={`w-full py-4 text-center font-medium ${action.color} ${
                idx < actions.length - 1 ? "border-b border-gray-200" : ""
              }`}
            >
              {action.label}
            </button>
          ))}
        </div>

        {/* Cancel Button */}
        <button className="w-full mt-3 py-4 text-center font-medium text-white bg-blue-600 rounded-2xl shadow-lg">
          Cancel
        </button>
      </div>
    </div>
  );
};

export default Action;
