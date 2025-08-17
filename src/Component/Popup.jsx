// src/components/Popup.jsx
import React from "react";

const Popup = ({ open, type, title, message, onClose, actions }) => {
  if (open !== type) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded-2xl shadow-lg w-[340px] animate-fadeIn">
        {/* Title */}
        <h3
          className={`text-lg font-semibold mb-2 ${
            type === "warning"
              ? "text-red-600"
              : type === "success"
              ? "text-green-600"
              : "text-gray-900"
          }`}
        >
          {title}
        </h3>

        {/* Message */}
        <p className="text-gray-600 mb-4">{message}</p>

        {/* Actions */}
        <div className="flex justify-end gap-2">{actions}</div>
      </div>
    </div>
  );
};

export default Popup;
