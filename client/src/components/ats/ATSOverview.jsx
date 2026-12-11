import DashboardIcon from "../dashboard/DashboardIcon.jsx";

const items = [["target", "Keyword & Skill Alignment", "Extracts technical and soft skills required by the job description."], ["user", "Role & Seniority Fit", "Evaluates experience-level and job-title alignment."], ["resume", "Formatting & Parsability", "Checks whether the resume structure is readable by ATS systems."]];

export default function ATSOverview() {
  return <section className="ats-evaluates"><p className="ats-overline">ANALYSIS FRAMEWORK</p><h2>What ATS Checker Evaluates</h2><div className="ats-evaluate-grid">{items.map(([icon, title, description]) => <article key={title}><span><DashboardIcon name={icon} size={18} /></span><div><strong>{title}</strong><p>{description}</p></div></article>)}</div></section>;
}
