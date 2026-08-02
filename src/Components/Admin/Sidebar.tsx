import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Briefcase,
  Folder,
  Video,
  Settings,
  PlusCircle,
} from "lucide-react";

function Sidebar() {
  const menu = [
    {
      title: "Dashboard",
      icon: <LayoutDashboard size={20} />,
      path: "/admin/dashboard",
    },
    {
      title: "Businesses",
      icon: <Briefcase size={20} />,
      path: "/admin/businesses",
    },
    {
      title: "Add Business",
      icon: <PlusCircle size={20} />,
      path: "/admin/businesses/add",
    },
    {
      title: "Categories",
      icon: <Folder size={20} />,
      path: "/admin/categories",
    },
    {
      title: "Add Category",
      icon: <PlusCircle size={20} />,
      path: "/admin/categories/add",
    },
    {
      title: "Videos",
      icon: <Video size={20} />,
      path: "/admin/videos",
    },
    {
      title: "Add Video",
      icon: <PlusCircle size={20} />,
      path: "/admin/videos/add",
    },
    {
      title: "Settings",
      icon: <Settings size={20} />,
      path: "/admin/settings",
    },
  ];

  return (
    <aside className="w-72 min-h-screen bg-slate-900 text-white">

      <div className="p-6 border-b border-slate-700">
        <h1 className="text-2xl font-bold">
          Admin Panel
        </h1>
      </div>

      <nav className="p-4 space-y-2">

        {menu.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-xl transition ${
                isActive
                  ? "bg-blue-600 text-white"
                  : "hover:bg-slate-800 text-gray-300"
              }`
            }
          >
            {item.icon}
            <span>{item.title}</span>
          </NavLink>
        ))}

      </nav>

    </aside>
  );
}

export default Sidebar;