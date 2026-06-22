import { useEffect, useState } from "react";
import DashboardCard from "../components/DashboardCard.jsx";
import { api } from "../services/api.js";

export default function Dashboard() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    api("/auth/me").then(setStats).catch(() => setStats({}));
  }, []);

  const cards = [
    ["Resume Score", stats?.metrics?.resumeScore ?? "--"],
    ["ATS Score", stats?.metrics?.atsScore ?? "--"],
    ["Roadmaps Generated", stats?.metrics?.roadmaps ?? 0],
    ["Interviews Practiced", stats?.metrics?.interviews ?? 0],
    ["Project Ideas Generated", stats?.metrics?.projects ?? 0],
    ["Total Chats", stats?.metrics?.chats ?? 0]
  ];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map(([label, value]) => <DashboardCard key={label} label={label} value={value} hint="Latest saved activity" />)}
      </div>
      <section className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="glass rounded-lg p-5">
          <h2 className="text-xl font-semibold">Recent Activity</h2>
          <div className="mt-4 space-y-3">
            {(stats?.activity || []).length ? stats.activity.map((item, index) => (
              <div key={index} className="rounded-lg bg-white/5 p-4 text-sm text-slate-300">{item}</div>
            )) : <p className="text-sm text-slate-400">Your generated reports and sessions will appear here.</p>}
          </div>
        </div>
        <div className="glass rounded-lg p-5">
          <h2 className="text-xl font-semibold">Career Progress</h2>
          <div className="mt-5 h-3 rounded-full bg-white/10">
            <div className="h-3 w-2/3 rounded-full bg-primary" />
          </div>
          <p className="mt-4 text-sm text-slate-400">Complete resume, ATS, interview, roadmap, and project ideas workflows to build a stronger profile.</p>
        </div>
      </section>
      <section className="glass rounded-lg p-5">
        <h2 className="text-xl font-semibold">Quick Access</h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {["/chat", "/resume", "/ats", "/interview"].map((path) => (
            <a key={path} href={path} className="rounded-lg border border-white/10 px-4 py-3 text-sm text-slate-300 transition hover:border-primary">{path.replace("/", "").toUpperCase()}</a>
          ))}
        </div>
      </section>
    </div>
  );
}
