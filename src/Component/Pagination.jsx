// src/components/Pagination.jsx
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Pagination({
  totalPages = 5,
  currentPage = 1,
  onPageChange = () => {},
  disabled = false,
}) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  const handlePrev = () => {
    if (!disabled && currentPage > 1) onPageChange(currentPage - 1);
  };

  const handleNext = () => {
    if (!disabled && currentPage < totalPages) onPageChange(currentPage + 1);
  };

  return (
    <div className="flex items-center space-x-2">
      {/* Previous Button */}
      <button
        onClick={handlePrev}
        disabled={disabled || currentPage === 1}
        className={`p-2 rounded-full border flex items-center justify-center
          ${disabled || currentPage === 1
            ? "text-gray-400 cursor-not-allowed border-gray-200"
            : "hover:bg-blue-50 hover:border-blue-400 text-gray-700"}
        `}
      >
        <ChevronLeft className="w-4 h-4" />
      </button>

      {/* Page Numbers */}
      {pages.map((page) => (
        <button
          key={page}
          onClick={() => !disabled && onPageChange(page)}
          disabled={disabled}
          className={`w-8 h-8 flex items-center justify-center rounded-full border 
            ${disabled
              ? "text-gray-400 border-gray-200 cursor-not-allowed"
              : page === currentPage
              ? "bg-blue-500 text-white border-blue-500"
              : "hover:bg-blue-50 hover:border-blue-400 text-gray-700 border-gray-300"}
          `}
        >
          {page}
        </button>
      ))}

      {/* Next Button */}
      <button
        onClick={handleNext}
        disabled={disabled || currentPage === totalPages}
        className={`p-2 rounded-full border flex items-center justify-center
          ${disabled || currentPage === totalPages
            ? "text-gray-400 cursor-not-allowed border-gray-200"
            : "hover:bg-blue-50 hover:border-blue-400 text-gray-700"}
        `}
      >
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
}
