import { Link } from "react-router-dom";
import DashboardIcon from "./DashboardIcon.jsx";

const tools = [["chat", "CareerGPT Chat", "Discuss interview preparation, coding problems, or career strategy.", "/chat", "blue"], ["resume", "Resume Review", "Optimize resume bullets and identify improvement opportunities.", "/resume", "violet"], ["target", "ATS Checker", "Evaluate your resume against job requirements.", "/ats", "green"], ["interview", "Mock Interview", "Practice role-specific behavioral and technical questions.", "/interview", "amber"]];

export default function QuickAccessTools() {
  return <section className="dashboard-quick-section"><div className="dashboard-section-title"><div><p className="dashboard-overline">START SOMETHING USEFUL</p><h2>Quick Access Tools</h2></div></div><div className="dashboard-quick-grid">{tools.map(([icon, title, description, href, tone]) => <Link to={href} key={title} className="dashboard-quick-card"><div className={`dashboard-quick-icon ${tone}`}><DashboardIcon name={icon} size={21} /></div><div><h3>{title}</h3><p>{description}</p></div><span className="dashboard-quick-arrow">↗</span></Link>)}</div></section>;
}
