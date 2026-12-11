import { useEffect, useState } from "react";
import { api } from "../services/api.js";
import AnalyticsCard from "../components/dashboard/AnalyticsCard.jsx";
import RecentActivity from "../components/dashboard/RecentActivity.jsx";
import CareerProgress from "../components/dashboard/CareerProgress.jsx";
import QuickAccessTools from "../components/dashboard/QuickAccessTools.jsx";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api("/auth/me").then(setStats).catch(() => setStats({})).finally(() => setLoading(false));
  }, []);

  const metrics = stats?.metrics || {};
  const userName = stats?.user?.name || "there";
  const cards = [["resume", "Resume Score", metrics.resumeScore ?? "--", metrics.resumeScore === undefined ? "No resume analysis yet" : "Latest saved analysis", "blue"], ["target", "ATS Match Score", metrics.atsScore ?? "--", metrics.atsScore === undefined ? "No ATS evaluation yet" : "Latest saved evaluation", "violet"], ["roadmap", "Roadmaps Generated", metrics.roadmaps ?? 0, metrics.roadmaps ? `${metrics.roadmapRole || "Career"} path available` : "Start a learning path", "green"], ["interview", "Interviews Practiced", metrics.interviews ?? 0, metrics.interviewRole ? `Latest: ${metrics.interviewRole}` : "No practice sessions yet", "amber"], ["project", "Project Concepts", metrics.projects ?? 0, metrics.projects ? "Recommendations saved" : "Generate your first ideas", "rose"], ["chat", "Total AI Chats", metrics.chats ?? 0, metrics.chats ? "Saved conversations" : "Start a career conversation", "blue"]];

  return <div className="dashboard-page">{loading ? <div className="dashboard-loading"><span /> Loading your workspace...</div> : <><section className="dashboard-metrics-grid">{cards.map(([icon, label, value, detail, tone]) => <AnalyticsCard key={label} icon={icon} label={label} value={value} detail={detail} tone={tone} />)}</section><section className="dashboard-main-grid"><RecentActivity activities={stats?.activity || []} /><CareerProgress metrics={metrics} /></section><QuickAccessTools /></>}</div>;
}
