// src/components/Alert.jsx
import React from "react";
import { XCircle, CheckCircle, AlertTriangle, Info } from "lucide-react";

const alertStyles = {
  info: {
    bg: "bg-blue-500 text-white",
    icon: <Info className="w-6 h-6" />,
  },
  success: {
    bg: "bg-green-500 text-white",
    icon: <CheckCircle className="w-6 h-6" />,
  },
  warning: {
    bg: "bg-yellow-500 text-white",
    icon: <AlertTriangle className="w-6 h-6" />,
  },
  error: {
    bg: "bg-red-500 text-white",
    icon: <XCircle className="w-6 h-6" />,
  },
};

export default function Alert({
  type = "info",
  title = "Notification",
  message = "This is an alert message.",
  actions = [],
  onClose,
}) {
  const styles = alertStyles[type];

  return (
    <div
      className={`flex items-start gap-3 p-4 rounded-2xl shadow-lg ${styles.bg}`}
    >
      {/* Icon */}
      <div className="mt-0.5">{styles.icon}</div>

      {/* Text */}
      <div className="flex-1">
        <h3 className="font-semibold">{title}</h3>
        <p className="text-sm opacity-90">{message}</p>

        {/* Action buttons */}
        {actions.length > 0 && (
          <div className="mt-3 flex gap-3">
            {actions.map((action, i) => (
              <button
                key={i}
                onClick={onClose}
                className="bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded-md text-sm font-medium transition"
              >
                {action}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Close Button */}
      {onClose && (
        <button
          onClick={onClose}
          className="ml-2 text-white/80 hover:text-white"
        >
          ✕
        </button>
      )}
    </div>
  );
}
