import { NavLink, useLocation } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const navItems = [
  { path: "/admin", label: "Overview", icon: "home" },
  { path: "/admin/stories", label: "Stories", icon: "file-text" },
  { path: "/admin/stories/create", label: "Create Story", icon: "plus" },
  { path: "/admin/projects", label: "Projects", icon: "folder" },
  { path: "/admin/media", label: "Media Library", icon: "image" },
  { path: "/admin/social", label: "Social Media", icon: "share" },
  { path: "/admin/business", label: "Business Info", icon: "building" },
  { path: "/admin/settings", label: "Settings", icon: "settings" },
];

const icons: Record<string, string> = {
  home: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 22V12h6v10",
  "file-text": "M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M16 13H8M16 17H8M10 9H8",
  plus: "M12 5v14M5 12h14",
  folder: "M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z",
  image: "M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2zM21 12l-5 5-5-5",
  share: "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8M16 6l-4-4-4 4M12 2v10",
  building: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2zM9 22V12h6v10",
  settings: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.09-.15a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2zM12 14a2 2 0 1 0 0-4 2 2 0 0 0 0 4z",
};

function Icon({ name, size = 20 }: { name: string; size?: number }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="shrink-0"
    >
      <path d={icons[name]} />
    </svg>
  );
}

export function Sidebar() {
  const location = useLocation();
  const { logout, isAdmin } = useAuth();

  return (
    <aside className="fixed inset-y-0 left-0 z-40 w-64 bg-foundry border-r border-white/10 transform transition-transform duration-300 lg:translate-x-0">
      <div className="flex h-full flex-col">
        {/* Logo */}
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-4">
          <a href="/admin" className="flex items-center gap-2">
            <svg
              width="32"
              height="32"
              viewBox="0 0 60 60"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="shrink-0"
            >
              <defs>
                <linearGradient id="copperGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#c66a3d" />
                  <stop offset="50%" stopColor="#d47a4a" />
                  <stop offset="100%" stopColor="#e08a5a" />
                </linearGradient>
                <linearGradient id="steelGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#17191b" />
                  <stop offset="50%" stopColor="#24282b" />
                  <stop offset="100%" stopColor="#17191b" />
                </linearGradient>
                <filter id="metalGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="1" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>
              <circle cx="30" cy="30" r="28" fill="url(#steelGradient)" filter="url(#metalGlow)" />
              <circle cx="30" cy="30" r="27" fill="none" stroke="url(#copperGradient)" strokeWidth="1.5" />
              <g transform="translate(5, 14)">
                <rect x="0" y="8" width="50" height="12" rx="2" fill="url(#steelGradient)" filter="url(#metalGlow)" />
                <rect x="-3" y="4" width="56" height="4" rx="1" fill="url(#steelGradient)" />
                <rect x="-3" y="22" width="56" height="4" rx="1" fill="url(#steelGradient)" />
                <line x1="25" y1="4" x2="25" y2="26" stroke="url(#copperGradient)" strokeWidth="3" strokeLinecap="round" filter="url(#metalGlow)" />
                <circle cx="25" cy="15" r="4" fill="url(#copperGradient)" filter="url(#metalGlow)" />
                <circle cx="8" cy="14" r="2.5" fill="#3a3f44" />
                <circle cx="42" cy="14" r="2.5" fill="#3a3f44" />
                <circle cx="8" cy="14" r="1.2" fill="#5a6066" />
                <circle cx="42" cy="14" r="1.2" fill="#5a6066" />
              </g>
            </svg>
            <span className="font-display text-sm font-bold tracking-tight text-white">RKA Admin</span>
          </a>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto p-4 space-y-1" aria-label="Admin navigation">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${
                  isActive
                    ? "bg-copper/15 text-copper border border-copper/30"
                    : "text-white/70 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              <Icon name={item.icon} size={18} />
              {item.label}
            </NavLink>
          ))}

          <div className="pt-4 mt-4 border-t border-white/10" />

          {/* Logout */}
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-white/70 hover:bg-white/5 hover:text-white transition-colors"
          >
            <Icon name="settings" size={18} />
            Logout
          </button>
        </nav>

        {/* Footer */}
        <div className="border-t border-white/10 p-4">
          <p className="text-xs text-white/40 text-center">
            Radheshyam Kreeshi Aujar Admin
          </p>
        </div>
      </div>
    </aside>
  );
}