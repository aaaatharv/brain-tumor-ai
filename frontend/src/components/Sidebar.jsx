import { NavLink } from "react-router-dom";
import { Brain, Home, UploadCloud, History, Info } from "lucide-react";

const links = [
  { to: "/", label: "Home", icon: Home },
  { to: "/upload", label: "Upload Image", icon: UploadCloud },
  { to: "/history", label: "History", icon: History },
  { to: "/about", label: "About", icon: Info },
];

export default function Sidebar() {
  return (
    <aside className="w-16 md:w-56 shrink-0 bg-slate-900 text-slate-300 min-h-screen sticky top-0 self-start h-screen">
      <div className="flex items-center gap-2 px-4 py-5 text-white font-semibold">
        <Brain size={22} className="text-blue-400 shrink-0" />
        <span className="hidden md:inline">BrainTumorAI</span>
      </div>
      <nav className="mt-2 px-2 space-y-1">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === "/"}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3 py-2 rounded-md text-sm transition ${
                isActive ? "bg-slate-700 text-white" : "hover:bg-slate-800"
              }`
            }
          >
            <Icon size={16} className="shrink-0" />
            <span className="hidden md:inline">{label}</span>
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
