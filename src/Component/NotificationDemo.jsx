import React, { useState } from "react";
import Alert from "./Alert";
import ColorButton from "./ColorButton";

export default function NotificationDemo() {
  const [activeAlert, setActiveAlert] = useState(null);
  const [badgeCount, setBadgeCount] = useState(0);

  const handleClick = (type) => {
    setActiveAlert(type);
    setBadgeCount((prev) => prev + 1);
  };

  return (
    <div className="p-6 space-y-6">
      {/* 🔔 Notification Badge */}
      <div className="flex justify-end pr-6">
        <div className="relative">
          <button className="p-3 bg-gray-200 rounded-full shadow">
            🔔
          </button>
          {badgeCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-2 py-0.5 rounded-full">
              {badgeCount}
            </span>
          )}
        </div>
      </div>

      {/* 🎨 Color Buttons */}
      <div className="flex gap-4">
        <ColorButton color="red" onClick={() => handleClick("error")} />
        <ColorButton color="blue" onClick={() => handleClick("info")} />
        <ColorButton color="green" onClick={() => handleClick("success")} />
        <ColorButton color="yellow" onClick={() => handleClick("warning")} />
        <ColorButton color="indigo" onClick={() => handleClick("info")} />
      </div>

      {/* 🚨 Show Alert */}
      {activeAlert && (
        <div className="mt-6">
          <Alert
            type={activeAlert}
            variant="filled"
            title="Notification"
            message="You clicked a button and triggered this alert!"
            actions={["OK"]}
          />
        </div>
      )}
    </div>
  );
}
