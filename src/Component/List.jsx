// src/components/List.jsx
import React from "react";
import { ChevronRight, Star, Info } from "lucide-react"; // sample icons

const ListItem = ({ 
  icon: Icon, 
  title, 
  details, 
  rightElement, 
  onClick 
}) => {
  return (
    <div
      onClick={onClick}
      className="flex items-center justify-between px-4 py-3 border-b border-gray-200 hover:bg-gray-50 cursor-pointer transition"
    >
      {/* Left side (icon + title) */}
      <div className="flex items-center gap-3">
        {Icon ? (
          <Icon className="w-5 h-5 text-blue-600" aria-hidden="true" />
        ) : null}
        <span className="text-gray-900 font-medium">{title}</span>
      </div>

      {/* Right side (details / element / chevron) */}
      <div className="flex items-center gap-2 text-gray-500">
        {details && <span className="text-sm">{details}</span>}
        {rightElement ? (
          rightElement
        ) : (
          <ChevronRight className="w-4 h-4 text-gray-400" />
        )}
      </div>
    </div>
  );
};

const List = ({ items }) => {
  return (
    <div className="w-full rounded-2xl bg-white border border-gray-200 shadow-sm overflow-hidden">
      {items.map((item, i) => (
        <ListItem key={i} {...item} />
      ))}
    </div>
  );
};

export default List;
