import DashboardIcon from "./DashboardIcon.jsx";

export default function CareerProgress({ metrics = {} }) {
  const items = [
    ["Resume & Portfolio", metrics.resumeAvailable ? 100 : null],
    ["Interview Preparation", metrics.interviews ? 100 : null],
    ["Learning Roadmaps", metrics.roadmaps ? 100 : null],
    ["Project Work", metrics.projects ? 100 : null]
  ];
  const available = items.filter(([, value]) => value !== null).map(([, value]) => value);
  const overall = available.length ? Math.round(available.reduce((sum, value) => sum + value, 0) / items.length) : null;
  return <section className="dashboard-panel progress-panel"><div className="dashboard-panel-heading"><div><p className="dashboard-overline">YOUR MOMENTUM</p><h2>Career Readiness &amp; Progress</h2></div><span className="dashboard-progress-badge"><DashboardIcon name="sparkle" size={14} /> {overall === null ? "No data yet" : `${overall}% tracked`}</span></div><div className="dashboard-readiness"><div className="dashboard-progress-ring" style={{ "--progress": `${overall || 0}%` }}><span>{overall === null ? "--" : `${overall}%`}</span></div><div><p>Overall readiness</p><strong>{overall === null ? "Not started" : "Keep building momentum"}</strong></div></div><div className="dashboard-progress-list">{items.map(([label, value]) => <div className="dashboard-progress-row" key={label}><div><span>{label}</span><b>{value === null ? "Not started" : `${value}%`}</b></div><div className="dashboard-progress-track"><i style={{ width: `${value || 0}%` }} /></div></div>)}</div></section>;
}
