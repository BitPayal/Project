import React from "react";
import { Emoji } from "iconoir-react";
import Avatar from "@/Component/Avatar";
import Card from "@/Component/Card";

export default function AvatarDemo() {
  const avatarSrc = "https://i.pravatar.cc/150?img=47";
  const sizes = ["xl", "lg", "md", "sm", "xs"];

  return (
    <Card className="gap-6" title="Avatars">
      {/* Image Avatars */}
      <div className="flex gap-3 items-center">
        {sizes.map((s) => (
          <Avatar key={`img-${s}`} variant="image" size={s} src={avatarSrc} />
        ))}
      </div>

      {/* Letter Avatars */}
      <div className="flex gap-3 items-center">
        {sizes.map((s) => (
          <Avatar key={`letter-${s}`} variant="letter" size={s} text="A" color="secondary" />
        ))}
      </div>

      {/* Icon Avatars */}
      <div className="flex gap-3 items-center">
        {sizes.map((s) => (
          <Avatar
            key={`icon-${s}`}
            variant="icon"
            size={s}         // ✅ use dynamic size
            icon={<Emoji />} // ✅ Iconoir Emoji
            color="success"
          />
        ))}
      </div>
    </Card>
  );
}
