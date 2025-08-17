// src/components/Stepper.jsx
import { Minus, Plus } from "lucide-react";
import { useState } from "react";

export default function Stepper({
  min = 0,
  max = 10,
  step = 1,
  initial = 0,
  disabled = false,
  onChange = () => {},
}) {
  const [value, setValue] = useState(initial);

  const updateValue = (newValue) => {
    if (newValue >= min && newValue <= max) {
      setValue(newValue);
      onChange(newValue);
    }
  };

  return (
    <div className="flex items-center border rounded-lg overflow-hidden w-fit">
      {/* Decrement */}
      <button
        onClick={() => updateValue(value - step)}
        disabled={disabled || value <= min}
        className={`p-2 border-r flex items-center justify-center
          ${disabled || value <= min
            ? "text-gray-400 cursor-not-allowed bg-gray-100"
            : "hover:bg-blue-50 text-gray-700"}
        `}
      >
        <Minus className="w-4 h-4" />
      </button>

      {/* Value */}
      <div className="px-4 py-2 text-gray-700 min-w-[40px] text-center">
        {value}
      </div>

      {/* Increment */}
      <button
        onClick={() => updateValue(value + step)}
        disabled={disabled || value >= max}
        className={`p-2 border-l flex items-center justify-center
          ${disabled || value >= max
            ? "text-gray-400 cursor-not-allowed bg-gray-100"
            : "hover:bg-blue-50 text-gray-700"}
        `}
      >
        <Plus className="w-4 h-4" />
      </button>
    </div>
  );
}
