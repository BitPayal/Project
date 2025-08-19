// src/components/ActionSheetDemo.jsx
import React, { useState } from "react";
import ActionSheet from "@/Component/ActionSheet";
import Button from "@/Component/Buttons";
import Card from "@/Component/Card";
export default function ActionSheetDemo() {
  const [open, setOpen] = useState(false);
  const [openWithTitle, setOpenWithTitle] = useState(false);

  return (
    <Card className="gap-6" title="Action Sheet">
      {/* First Example */}
      <Button onClick={() => setOpen(true)}>Open Action Sheet</Button>
      {open && (
        <ActionSheet
          actions={[
            { label: "Action", onClick: () => alert("Clicked!") },
            { label: "Action", onClick: () => alert("Clicked!") },
            { label: "Action", onClick: () => alert("Clicked!") },
            { label: "Action", onClick: () => alert("Clicked!") },
          ]}
          onCancel={() => setOpen(false)}
        />
      )}

      {/* Second Example with Title + Description */}
      <Button onClick={() => setOpenWithTitle(true)}>Open With Title</Button>
      {openWithTitle && (
        <ActionSheet
          title="Title"
          description="Keep your messages short, but make sure they cover everything you need to say."
          actions={[
            { label: "Action", onClick: () => alert("Clicked!") },
            { label: "Action", onClick: () => alert("Clicked!") },
            { label: "Action", onClick: () => alert("Clicked!") },
            { label: "Action", onClick: () => alert("Clicked!") },
          ]}
          onCancel={() => setOpenWithTitle(false)}
        />
      )}
    </Card>
  );
}