// src/components/Card.jsx
import React from "react";

// helper for safely merging Tailwind classes
const cn = (...classes) => classes.filter(Boolean).join(" ");

const Card = ({ children, className }) => (
  <section
    className={cn(
      "w-full rounded-2xl bg-white border border-gray-200 shadow-sm p-8",
      className
    )}
  >
    {children}
  </section>
);

export default Card;
