import DashboardIcon from "../dashboard/DashboardIcon.jsx";

const insights = [["target", "ATS & Keyword Match", "Evaluate resume keywords and compatibility with your target role.", "blue"], ["sparkle", "Impact Quantifier", "Identify opportunities to communicate measurable achievements.", "violet"], ["project", "Tech Stack Verification", "Review technical skills and their relevance to the target role.", "green"], ["roadmap", "Tailored Action Steps", "Get practical recommendations to improve your resume.", "amber"]];

export default function ResumePreview() {
  return <aside className="resume-preview-card"><p className="resume-overline">CAREER INSIGHTS PREVIEW</p><h2>What CareerGPT Analyzes</h2><div className="resume-insight-list">{insights.map(([icon, title, description, tone]) => <div className="resume-insight" key={title}><span className={`resume-insight-icon ${tone}`}><DashboardIcon name={icon} size={17} /></span><div><strong>{title}</strong><p>{description}</p></div><span className="resume-insight-mark">↗</span></div>)}</div></aside>;
}
