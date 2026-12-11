import DashboardIcon from "./DashboardIcon.jsx";

export default function AnalyticsCard({ icon, label, value, detail, tone = "blue" }) {
  return <article className="dashboard-analytics-card"><div className={`dashboard-metric-icon ${tone}`}><DashboardIcon name={icon} size={18} /></div><p className="dashboard-card-label">{label}</p><p className="dashboard-card-value">{value}</p><p className="dashboard-card-detail">{detail}</p></article>;
}
