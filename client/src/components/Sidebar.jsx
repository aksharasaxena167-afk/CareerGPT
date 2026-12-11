import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { clearSession } from "../services/api.js";
import DashboardIcon from "./dashboard/DashboardIcon.jsx";

const links = [["CareerGPT Chat", "/chat", "chat"], ["Resume Analyzer", "/resume", "resume"], ["ATS Checker", "/ats", "target"], ["Interview Prep", "/interview", "interview"], ["Learning Roadmap", "/roadmap", "roadmap"], ["Project Ideas Generator", "/projects", "project"]];

export default function Sidebar() {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  function logout() { clearSession(); navigate("/login"); }
  function goBack() { if (window.history.length > 1) navigate(-1); else navigate("/"); setOpen(false); }
  return <>
    <button type="button" className="dashboard-mobile-menu" aria-label="Open navigation" onClick={() => setOpen(true)}><span /><span /><span /></button>
    {open && <button type="button" className="dashboard-sidebar-overlay" aria-label="Close navigation" onClick={() => setOpen(false)} />}
    <aside className={`dashboard-sidebar ${open ? "is-open" : ""}`}>
      <NavLink to="/dashboard" className="dashboard-sidebar-brand" onClick={() => setOpen(false)}><span className="dashboard-brand-mark">✦</span><span><strong>Career<span>GPT</span></strong><small>AI Career Operating System</small></span></NavLink>
      <button type="button" className="dashboard-new-chat" onClick={() => { navigate("/chat"); setOpen(false); }}><DashboardIcon name="sparkle" size={16} /> New Chat</button>
      <nav className="dashboard-sidebar-nav" aria-label="Main navigation">{links.map(([label, href, icon]) => <NavLink key={href} to={href} onClick={() => setOpen(false)} className={({ isActive }) => `dashboard-sidebar-link ${isActive ? "is-active" : ""}`}><DashboardIcon name={icon} size={18} /><span>{label}</span></NavLink>)}</nav>
      <div className="dashboard-sidebar-bottom"><button type="button" className="dashboard-sidebar-link dashboard-back-link" onClick={goBack}><DashboardIcon name="back" size={18} /><span>Back</span></button><div className="dashboard-settings"><button type="button" className="dashboard-sidebar-link" aria-expanded={settingsOpen} onClick={() => setSettingsOpen(!settingsOpen)}><DashboardIcon name="settings" size={18} /><span>Settings</span><DashboardIcon name="chevron" size={15} /></button>{settingsOpen && <NavLink to="/profile" onClick={() => setOpen(false)} className="dashboard-settings-profile"><DashboardIcon name="user" size={16} /> Profile</NavLink>}</div><button type="button" onClick={logout} className="dashboard-sidebar-link dashboard-logout"><DashboardIcon name="logout" size={18} /><span>Logout</span></button></div>
    </aside>
  </>;
}
