import { Link, useLocation } from "react-router-dom";
import { getUser } from "../services/api.js";

const titles = {
  "/dashboard": "Dashboard",
  "/chat": "CareerGPT Chat",
  "/resume": "Resume Analyzer",
  "/ats": "ATS Checker",
  "/interview": "Interview Preparation",
  "/roadmap": "Learning Roadmap",
  "/projects": "Project Ideas Generator",
  "/profile": "Profile"
};

const mobileLinks = [
  ["/dashboard", "Dashboard"],
  ["/chat", "Chat"],
  ["/resume", "Resume"],
  ["/ats", "ATS"],
  ["/interview", "Interview"],
  ["/roadmap", "Roadmap"],
  ["/projects", "Project Ideas"],
  ["/profile", "Profile"]
];

export default function Navbar() {
  const location = useLocation();
  const user = getUser();

  return (
    <header className="sticky top-0 z-30 border-b border-white/10 bg-navy/85 px-4 py-4 backdrop-blur sm:px-6 lg:px-8">
      <div className="flex items-center justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.25em] text-primary">CareerGPT</p>
          <h1 className="text-xl font-semibold">{titles[location.pathname] || "Workspace"}</h1>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/chat" className="hidden rounded-lg border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:border-primary sm:block">
            New Chat
          </Link>
          <Link to="/profile" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-sm font-semibold">
            {(user?.name || "U").slice(0, 1).toUpperCase()}
          </Link>
        </div>
      </div>
      <div className="mt-4 overflow-x-auto lg:hidden">
        <div className="flex min-w-max gap-2">
          {mobileLinks.map(([href, label]) => (
            <Link
              key={href}
              to={href}
              className={`rounded-lg border px-3 py-2 text-sm transition ${
                location.pathname === href ? "border-primary bg-primary/15 text-primary" : "border-white/10 text-slate-300"
              }`}
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </header>
  );
}
