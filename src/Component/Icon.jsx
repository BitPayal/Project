// src/components/Icon.jsx
import React from "react";
import {
  Home,
  Settings,
  Search,
  Music,
  Play,
  Pause,
  Camera,
  Image,
  Video,
  MapPin,
  Navigation,
  Compass,
  Shield,
  Lock,
  Eye,
  Phone,
  MessageCircle,
  Mail,
  Car,
  Bike,
  Bus,
  User,
  Users,
  UserCheck,
  ShoppingCart,
  Tag,
  CreditCard,
  Cloud,
  Sun,
  CloudRain,
  GitBranch,
  GitCommit,
  GitMerge,
} from "lucide-react";

const categories = [
  {
    title: "Navigation",
    icons: [<Home />, <Search />, <Navigation />],
  },
  {
    title: "Music",
    icons: [<Music />, <Play />, <Pause />],
  },
  {
    title: "Photos & Videos",
    icons: [<Camera />, <Image />, <Video />],
  },
  {
    title: "Maps",
    icons: [<MapPin />, <Compass />, <Navigation />],
  },
  {
    title: "Security",
    icons: [<Shield />, <Lock />, <Eye />],
  },
  {
    title: "Communication",
    icons: [<Phone />, <MessageCircle />, <Mail />],
  },
  {
    title: "Transport",
    icons: [<Car />, <Bike />, <Bus />],
  },
  {
    title: "Identity",
    icons: [<User />, <Users />, <UserCheck />],
  },
  {
    title: "Shopping",
    icons: [<ShoppingCart />, <Tag />, <CreditCard />],
  },
  {
    title: "Weather & Cloud",
    icons: [<Cloud />, <Sun />, <CloudRain />],
  },
  {
    title: "Git",
    icons: [<GitBranch />, <GitCommit />, <GitMerge />],
  },
];

const Icon = () => {
  return (
    <div className="p-6 space-y-8">
      {/* H1 Title */}
      <h1 className="text-4xl font-semibold">Icons Showcase</h1>

      {categories.map((cat, idx) => (
        <div key={idx} className="space-y-4">
          {/* H3 Title */}
          <h3 className="text-2xl font-semibold">{cat.title}</h3>

          {/* Icons */}
          <div className="flex gap-6">
            {cat.icons.map((IconComp, i) => (
              <div
                key={i}
                className="p-4 rounded-2xl shadow-md flex items-center justify-center bg-gray-50"
              >
                {IconComp}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Icon;
