import { Link, useLocation } from "react-router-dom";
import { getUser } from "../services/api.js";
import DashboardIcon from "./dashboard/DashboardIcon.jsx";

const titles = { "/chat": "CareerGPT Chat", "/resume": "Resume Analyzer", "/ats": "ATS Checker", "/interview": "Interview Preparation", "/roadmap": "Learning Roadmap", "/projects": "Project Ideas Generator", "/profile": "Profile" };
const mobileLinks = [["/chat", "Chat"], ["/resume", "Resume"], ["/ats", "ATS"], ["/interview", "Interview"], ["/roadmap", "Roadmap"], ["/projects", "Project Ideas"], ["/profile", "Profile"]];

function DashboardHeader({ user }) {
  return <header className="dashboard-header"><div className="dashboard-header-copy"><div className="dashboard-breadcrumb"><span>CareerGPT</span><b>/</b><strong>Dashboard</strong></div><p>Welcome back, <strong>{user?.name || "there"}</strong> <span className="dashboard-header-muted">• Keep your career momentum moving.</span></p></div><div className="dashboard-header-actions"><label className="dashboard-search"><DashboardIcon name="search" size={17} /><input aria-label="Search workspace" placeholder="Search chats, resumes, roadmaps..." /></label><Link to="/resume" className="dashboard-analysis-button"><DashboardIcon name="plus" size={16} /> New Analysis</Link><Link to="/profile" className="dashboard-avatar" aria-label="Open profile">{(user?.name || "U").slice(0, 1).toUpperCase()}</Link></div></header>;
}

function ChatHeader({ user }) {
  return <header className="chat-header"><div className="chat-header-copy"><div className="chat-breadcrumb"><span>CareerGPT</span><b>/</b><strong>CareerGPT Chat</strong></div><p>Welcome back, <strong>{user?.name || "there"}</strong><span> • Your AI career workspace is ready.</span></p></div><div className="chat-header-actions"><button type="button" className="chat-new-button" onClick={() => window.dispatchEvent(new CustomEvent("careergpt:new-chat"))}><DashboardIcon name="plus" size={16} /> New Chat</button><Link to="/profile" className="dashboard-avatar" aria-label="Open profile">{(user?.name || "U").slice(0, 1).toUpperCase()}</Link></div></header>;
}

function ResumeHeader({ user }) {
  return <header className="resume-header"><div><div className="resume-breadcrumb"><span>CareerGPT</span><b>/</b><strong>Resume Analyzer</strong></div><p>Upload your resume to get instant ATS scoring, skill gap analysis, and tailored rewrite recommendations.</p></div><Link to="/profile" className="dashboard-avatar" aria-label="Open profile">{(user?.name || "U").slice(0, 1).toUpperCase()}</Link></header>;
}

function ATSHeader({ user }) {
  return <header className="ats-header"><div><div className="ats-breadcrumb"><span>CareerGPT</span><b>/</b><strong>ATS Checker</strong></div><p>Compare your resume against any job description for instant ATS compatibility and keyword gap insights.</p></div><div className="ats-header-actions"><a href="#recent-scans" className="ats-history-button"><DashboardIcon name="history" size={16} /> Scan History</a><Link to="/profile" className="dashboard-avatar" aria-label="Open profile">{(user?.name || "U").slice(0, 1).toUpperCase()}</Link></div></header>;
}

function ProjectsHeader({ user }) {
  return <header className="projects-header"><div><div className="projects-breadcrumb"><span>CareerGPT</span><b>/</b><strong>Project Ideas Generator</strong></div><p>Discover portfolio-worthy project ideas tailored to your target role, tech stack, and experience level.</p></div><div className="projects-header-actions"><a href="#project-blueprints" className="projects-saved-button"><DashboardIcon name="bookmark" size={16} /> Saved Ideas</a><Link to="/profile" className="dashboard-avatar" aria-label="Open profile">{(user?.name || "U").slice(0, 1).toUpperCase()}</Link></div></header>;
}

function InterviewHeader({ user }) {
  return <header className="interview-header"><div><div className="interview-breadcrumb"><span>CareerGPT</span><b>/</b><strong>Interview Prep</strong></div><p>AI-Powered Interview Preparation <b>•</b> Practice realistic technical, system design, and behavioral mock interviews tailored to your target role.</p></div><div className="interview-header-actions"><a href="#session-history" className="interview-history-button"><DashboardIcon name="history" size={16} /> Session History</a><Link to="/profile" className="dashboard-avatar" aria-label="Open profile">{(user?.name || "U").slice(0, 1).toUpperCase()}</Link></div></header>;
}

function RoadmapHeader({ user }) {
  return <header className="roadmap-header"><div><div className="roadmap-breadcrumb"><span>CareerGPT</span><b>/</b><strong>Learning Roadmap</strong></div><p>AI Learning Roadmaps <b>•</b> Generate structured, step-by-step career roadmaps tailored to your target role, skill gaps, and timeline.</p></div><div className="roadmap-header-actions"><Link to="/profile" className="dashboard-avatar" aria-label="Open profile">{(user?.name || "U").slice(0, 1).toUpperCase()}</Link></div></header>;
}

export default function Navbar() {
  const location = useLocation();
  const user = getUser();
  if (location.pathname === "/dashboard") return <DashboardHeader user={user} />;
  if (location.pathname === "/chat") return <ChatHeader user={user} />;
  if (location.pathname === "/resume") return <ResumeHeader user={user} />;
  if (location.pathname === "/ats") return <ATSHeader user={user} />;
  if (location.pathname === "/projects") return <ProjectsHeader user={user} />;
  if (location.pathname === "/interview") return <InterviewHeader user={user} />;
  if (location.pathname === "/roadmap") return <RoadmapHeader user={user} />;
  return <header className="sticky top-0 z-30 border-b border-white/10 bg-navy/85 px-4 py-4 backdrop-blur sm:px-6 lg:px-8"><div className="flex items-center justify-between gap-4"><div><p className="text-xs uppercase tracking-[0.25em] text-primary">CareerGPT</p><h1 className="text-xl font-semibold">{titles[location.pathname] || "Workspace"}</h1></div><div className="flex items-center gap-3"><Link to="/chat" className="hidden rounded-lg border border-white/10 px-4 py-2 text-sm text-slate-300 transition hover:border-primary sm:block">New Chat</Link><Link to="/profile" className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-sm font-semibold">{(user?.name || "U").slice(0, 1).toUpperCase()}</Link></div></div><div className="mt-4 overflow-x-auto lg:hidden"><div className="flex min-w-max gap-2">{mobileLinks.map(([href, label]) => <Link key={href} to={href} className={`rounded-lg border px-3 py-2 text-sm transition ${location.pathname === href ? "border-primary bg-primary/15 text-primary" : "border-white/10 text-slate-300"}`}>{label}</Link>)}</div></div></header>;
}
