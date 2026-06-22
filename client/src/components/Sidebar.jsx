import { NavLink, useNavigate } from "react-router-dom";
import { clearSession } from "../services/api.js";

const links = [
  ["CareerGPT Chat", "/chat"],
  ["Resume Analyzer", "/resume"],
  ["ATS Checker", "/ats"],
  ["Interview Prep", "/interview"],
  ["Learning Roadmap", "/roadmap"],
  ["Project Ideas Generator", "/projects"],
  ["Dashboard", "/dashboard"],
  ["Profile", "/profile"]
];

export default function Sidebar() {
  const navigate = useNavigate();
  const active = "bg-primary/15 text-primary border-primary/30";

  function logout() {
    clearSession();
    navigate("/login");
  }

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-72 border-r border-white/10 bg-sidebar p-5 lg:block">
      <NavLink to="/dashboard" className="block">
        <div className="text-2xl font-bold">Career<span className="text-primary">GPT</span></div>
        <p className="mt-1 text-sm text-slate-400">AI career operating system</p>
      </NavLink>
      <nav className="mt-8 space-y-2">
        {links.map(([label, href]) => (
          <NavLink
            key={href}
            to={href}
            className={({ isActive }) =>
              `block rounded-lg border border-transparent px-4 py-3 text-sm text-slate-300 transition hover:bg-white/5 ${isActive ? active : ""}`
            }
          >
            {label}
          </NavLink>
        ))}
      </nav>
      <button onClick={logout} className="absolute bottom-5 left-5 right-5 rounded-lg border border-white/10 px-4 py-3 text-left text-sm text-slate-300 transition hover:border-red-400/40 hover:text-red-300">
        Logout
      </button>
    </aside>
  );
}
