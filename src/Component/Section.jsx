// src/components/Section.jsx
import React from "react";
import Card from "./Card"; // make sure Card.jsx exists

const Section = ({ id, icon: Icon, title, description, children }) => {
  return (
    <Card id={id} className="scroll-mt-24">
      {/* Header */}
      <div className="flex items-start gap-3 mb-6">
        {Icon ? (
          <Icon className="w-6 h-6 text-gray-700 mt-1" aria-hidden="true" />
        ) : null}
        <div>
          <h2 className="text-black text-2xl font-semibold leading-tight">
            {title}
          </h2>
          {description ? (
            <p className="text-gray-500 mt-1">{description}</p>
          ) : null}
        </div>
      </div>

      {/* Body */}
      {children}
    </Card>
  );
};

export default Section;
