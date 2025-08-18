import React from "react";
import Button from "@/Component/Buttons";
import Card from "@/Component/Card";

export default function ButtonsDemo() {
  return (
    <Card className="gap-6" title="Buttons">
   <Button variant="filled" color="primary">Primary</Button>
<Button variant="outline" color="secondary">Secondary</Button>
<Button variant="ghost" color="success">Success</Button>
<Button variant="icon" color="danger">Danger</Button>

    </Card>
  );
}
