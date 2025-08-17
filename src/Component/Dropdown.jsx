// src/components/Dropdown.jsx
import { useState } from "react";
import { ChevronDown, Check } from "lucide-react";

export default function Dropdown({ label = "Select", options = [], disabled = false }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selected, setSelected] = useState([]);

  const toggleOption = (option) => {
    if (selected.includes(option)) {
      setSelected(selected.filter((o) => o !== option));
    } else {
      setSelected([...selected, option]);
    }
  };

  return (
    <div className="relative w-64">
      {/* Dropdown Button */}
      <button
        disabled={disabled}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-full flex items-center justify-between px-4 py-2 border rounded-lg bg-white shadow-sm 
          ${disabled ? "cursor-not-allowed bg-gray-100 text-gray-400" : "hover:border-blue-400"}
        `}
      >
        <span className="text-gray-700">
          {selected.length > 0 ? `Selected: ${selected.join(", ")}` : label}
        </span>
        <ChevronDown className="w-4 h-4 text-gray-500" />
      </button>

      {/* Dropdown Menu */}
      {isOpen && (
        <ul className="absolute mt-2 w-full bg-white border rounded-lg shadow-md z-10">
          {options.map((option, idx) => (
            <li
              key={idx}
              onClick={() => toggleOption(option)}
              className={`flex items-center justify-between px-4 py-2 cursor-pointer hover:bg-blue-50 ${
                selected.includes(option) ? "bg-blue-100" : ""
              }`}
            >
              <span>{option}</span>
              {selected.includes(option) && <Check className="w-4 h-4 text-blue-500" />}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
