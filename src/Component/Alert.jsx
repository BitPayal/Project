import React from "react";
import { CheckCircle, Info, AlertTriangle, XCircle } from "lucide-react";

const alertStyles = {
  success: {
    bg: "bg-green-500",
    icon: <CheckCircle className="w-5 h-5 text-white mr-2" />,
    text: "text-white",
  },
  info: {
    bg: "bg-blue-500",
    icon: <Info className="w-5 h-5 text-white mr-2" />,
    text: "text-white",
  },
  warning: {
    bg: "bg-yellow-500",
    icon: <AlertTriangle className="w-5 h-5 text-white mr-2" />,
    text: "text-white",
  },
  error: {
    bg: "bg-red-500",
    icon: <XCircle className="w-5 h-5 text-white mr-2" />,
    text: "text-white",
  },
  default: {
    bg: "bg-gray-500",
    icon: <Info className="w-5 h-5 text-white mr-2" />,
    text: "text-white",
  },
};

export default function Alert({ type = "default", message }) {
  const style = alertStyles[type] || alertStyles.default;

  return (
    <div className={`${style.bg} ${style.text} flex items-center p-4 rounded-lg shadow-md`}>
      {style.icon}
      <span className="font-medium">{message}</span>
    </div>
  );
}
