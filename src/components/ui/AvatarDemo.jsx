import React from "react";
import { Smile } from "lucide-react";
import Avatar from "@/Component/Avatar";
import Card from "@/Component/Card";

export default function AvatarDemo() {
  const avatarSrc = "https://i.pravatar.cc/150?img=47"; // sample avatar
  const sizeList = ["xl", "lg", "md", "sm", "xs"];

  const sections = [
    { title: "Image Avatars", render: (s) => <Avatar size={s} src={avatarSrc} /> },
    { title: "Letter Avatars", render: (s) => <Avatar size={s} text="A" variant="secondary" /> },
    { title: "Icon Avatars", render: (s) => <Avatar size={s} icon={<Smile size={20} />} variant="success" /> },
  ];

  return (
   <Card className="gap-6" title="Avatar">


      <div className="border-2 border-dashed border-purple-300 rounded-xl p-4 space-y-6">
        {sections.map(({ title, render }) => (
          <div key={title} className="flex items-center gap-3">
            {sizeList.map((s) => render(s))}
          </div>
        ))}
      </div>
    </Card>
  );
}
