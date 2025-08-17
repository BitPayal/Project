import { ArrowLeft, ArrowRight } from "lucide-react";

const groupBase =
  "px-5 py-3 text-base font-semibold border inline-flex items-center justify-center w-32";

export default function ButtonGroup() {
  return (
    <div className="space-y-6">
      {/* Default */}
      <div>
        <h3 className="text-gray-700 font-medium mb-2">Default</h3>
        <div className="inline-flex rounded-md shadow-sm" role="group">
          <button className={`${groupBase} bg-white text-gray-700 border-gray-300 rounded-l-lg`}>
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button className={`${groupBase} bg-white text-gray-700 border-t border-b border-gray-300`}>
            Button
          </button>
          <button className={`${groupBase} bg-white text-gray-700 border-gray-300 rounded-r-lg`}>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Hover */}
      <div>
        <h3 className="text-gray-700 font-medium mb-2">Hover</h3>
        <div className="inline-flex rounded-md shadow-sm" role="group">
          <button className={`${groupBase} bg-blue-50 text-blue-600 border-blue-400 rounded-l-lg`}>
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button className={`${groupBase} bg-blue-50 text-blue-600 border-t border-b border-blue-400`}>
            Button
          </button>
          <button className={`${groupBase} bg-blue-50 text-blue-600 border-blue-400 rounded-r-lg`}>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Focus */}
      <div>
        <h3 className="text-gray-700 font-medium mb-2">Focus</h3>
        <div className="inline-flex rounded-md shadow-sm" role="group">
          <button className={`${groupBase} bg-white text-blue-600 border-blue-500 ring-2 ring-blue-400 rounded-l-lg`}>
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button className={`${groupBase} bg-white text-blue-600 border-t border-b border-blue-500 ring-2 ring-blue-400`}>
            Button
          </button>
          <button className={`${groupBase} bg-white text-blue-600 border-blue-500 ring-2 ring-blue-400 rounded-r-lg`}>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Press */}
      <div>
        <h3 className="text-gray-700 font-medium mb-2">Press</h3>
        <div className="inline-flex rounded-md shadow-sm" role="group">
          <button className={`${groupBase} bg-blue-200 text-blue-700 border-blue-500 rounded-l-lg`}>
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button className={`${groupBase} bg-blue-200 text-blue-700 border-t border-b border-blue-500`}>
            Button
          </button>
          <button className={`${groupBase} bg-blue-200 text-blue-700 border-blue-500 rounded-r-lg`}>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Selected */}
      <div>
        <h3 className="text-gray-700 font-medium mb-2">Selected</h3>
        <div className="inline-flex rounded-md shadow-sm" role="group">
          <button className={`${groupBase} bg-blue-600 text-white border-blue-600 rounded-l-lg`}>
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button className={`${groupBase} bg-blue-600 text-white border-t border-b border-blue-600`}>
            Button
          </button>
          <button className={`${groupBase} bg-blue-600 text-white border-blue-600 rounded-r-lg`}>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Disabled */}
      <div>
        <h3 className="text-gray-700 font-medium mb-2">Disabled</h3>
        <div className="inline-flex rounded-md shadow-sm" role="group">
          <button disabled className={`${groupBase} bg-gray-100 text-gray-400 border-gray-300 rounded-l-lg cursor-not-allowed`}>
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button disabled className={`${groupBase} bg-gray-100 text-gray-400 border-t border-b border-gray-300 cursor-not-allowed`}>
            Button
          </button>
          <button disabled className={`${groupBase} bg-gray-100 text-gray-400 border-gray-300 rounded-r-lg cursor-not-allowed`}>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
