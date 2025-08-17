// src/components/ContextMenu.jsx
import React, { useState, useRef, useEffect } from "react";
import { MoreHorizontal } from "lucide-react";

const ContextMenu = ({ items = [] }) => {
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef(null);

  // Close when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="relative inline-block" ref={menuRef}>
      {/* Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 rounded-full hover:bg-gray-100 transition"
      >
        <MoreHorizontal className="w-5 h-5 text-gray-600" />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute right-0 mt-2 w-40 bg-white border border-gray-200 shadow-lg rounded-xl z-50">
          <ul className="py-2 text-sm text-gray-700">
            {items.map((item, index) => (
              <li key={index}>
                <button
                  onClick={item.onClick}
                  className={`w-full text-left px-4 py-2 hover:bg-gray-100 flex items-center gap-2 ${
                    item.danger ? "text-red-500" : ""
                  }`}
                >
                  {item.icon && <item.icon className="w-4 h-4" />}
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

export default ContextMenu;
