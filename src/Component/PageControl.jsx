// src/components/PageControl.jsx
import { cn } from "@/lib/utils"; // optional helper for conditional classes, remove if not using

export default function PageControl({
  total = 5,
  current = 1,
  onChange = () => {},
  orientation = "horizontal", // "horizontal" | "vertical"
  disabled = false,
}) {
  const dots = Array.from({ length: total }, (_, i) => i + 1);

  return (
    <div
      className={cn(
        "flex items-center",
        orientation === "vertical" ? "flex-col space-y-2" : "space-x-2"
      )}
    >
      {dots.map((dot) => (
        <button
          key={dot}
          onClick={() => !disabled && onChange(dot)}
          disabled={disabled}
          className={cn(
            "w-3 h-3 rounded-full border transition-colors",
            disabled
              ? "bg-gray-200 border-gray-200 cursor-not-allowed"
              : dot === current
              ? "bg-blue-500 border-blue-500"
              : "bg-gray-300 border-gray-300 hover:bg-blue-400 hover:border-blue-400"
          )}
        />
      ))}
    </div>
  );
}
