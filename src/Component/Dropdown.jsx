// src/components/Dropbox.jsx
import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, Check } from "lucide-react";

const optionsList = ["Option 1", "Option 2", "Option 3", "Option 4", "Option 5"];

export default function Dropbox() {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState([]);
  const dropdownRef = useRef(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const toggleOption = (option) => {
    setSelected((prev) =>
      prev.includes(option)
        ? prev.filter((o) => o !== option)
        : [...prev, option]
    );
  };

  return (
    <div className="relative w-64" ref={dropdownRef}>
      {/* Dropdown Button */}
      <button
        onClick={() => setIsOpen((prev) => !prev)} // 👈 toggle open/close
        className="w-full flex justify-between items-center border border-indigo-400 rounded-lg px-3 py-2 text-sm font-medium text-gray-700 focus:outline-none"
      >
        {selected.length > 0
          ? `Selected: ${selected.length} option${selected.length > 1 ? "s" : ""}`
          : "Select"}
        <ChevronDown
          className={`w-4 h-4 text-indigo-500 ml-2 transition-transform duration-200 ${
            isOpen ? "rotate-180" : "rotate-0"
          }`}
        />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-1 w-full bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto z-10">
          {optionsList.map((option) => (
            <div
              key={option}
              onClick={() => toggleOption(option)}
              className="flex items-center justify-between px-3 py-2 cursor-pointer hover:bg-indigo-50 text-sm"
            >
              <span>{option}</span>
              {selected.includes(option) ? (
                <Check className="w-4 h-4 text-indigo-500" />
              ) : null}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
