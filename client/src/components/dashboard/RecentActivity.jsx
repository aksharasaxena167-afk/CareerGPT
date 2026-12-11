import DashboardIcon from "./DashboardIcon.jsx";

const iconByType = { resume: "resume", ats: "target", interview: "interview", roadmap: "roadmap", project: "project", chat: "chat" };

function relativeTime(timestamp) {
  if (!timestamp) return "";
  const minutes = Math.max(1, Math.round((Date.now() - new Date(timestamp).getTime()) / 60000));
  if (minutes < 60) return `${minutes}m ago`;
  if (minutes < 1440) return `${Math.round(minutes / 60)}h ago`;
  if (minutes < 10080) return `${Math.round(minutes / 1440)}d ago`;
  return new Date(timestamp).toLocaleDateString(undefined, { month: "short", day: "numeric" });
}

export default function RecentActivity({ activities = [] }) {
  return <section className="dashboard-panel activity-panel"><div className="dashboard-panel-heading"><div><p className="dashboard-overline">WORKSPACE PULSE</p><h2>Recent AI Career Activity</h2></div><span className="dashboard-live-dot">Live</span></div>{activities.length ? <div className="dashboard-activity-list">{activities.map((activity) => <div className="dashboard-activity-row" key={`${activity.type}-${activity.timestamp}`}><div className={`dashboard-activity-icon ${activity.type}`}><DashboardIcon name={iconByType[activity.type] || "sparkle"} size={17} /></div><div className="dashboard-activity-copy"><strong>{activity.title}</strong><span>{activity.description}</span></div><time>{relativeTime(activity.timestamp)}</time></div>)}</div> : <div className="dashboard-empty-state"><div className="dashboard-empty-icon"><DashboardIcon name="sparkle" size={22} /></div><p>Your recent career activities will appear here.</p><a href="/chat">Start with CareerGPT Chat</a></div>}</section>;
}
