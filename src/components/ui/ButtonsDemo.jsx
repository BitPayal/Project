import React from "react";
import Button from "@/Component/Buttons";

export default function ButtonsDemo() {
  return (
    <div className="flex flex-col gap-4 p-6">
      {/* Filled Button */}
      <Button variant="filled">Click Me</Button>

      {/* Outline Button */}
      <Button variant="outline">Outline Button</Button>

      {/* Icon Button */}
      <Button variant="icon" />
    </div>
  );
}
