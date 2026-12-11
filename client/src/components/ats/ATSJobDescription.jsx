import DashboardIcon from "../dashboard/DashboardIcon.jsx";

const roles = { "Software Engineer": "Software Engineer role requiring JavaScript, React, Node.js, APIs, testing, Git, and problem-solving skills.", "Full-Stack Developer": "Full-Stack Developer role requiring React, Node.js, Express, databases, REST APIs, cloud deployment, and collaboration.", "Product Manager": "Product Manager role requiring product strategy, user research, roadmap planning, analytics, communication, and stakeholder management." };

export default function ATSJobDescription({ value, onChange, onRoleSelect }) {
  return <div className="ats-job-column"><p className="ats-step-title">2. Target Job Description</p><label className="ats-textarea-label"><span><DashboardIcon name="resume" size={14} /> Paste job description or enter a job URL...</span><textarea required rows="8" value={value} onChange={(event) => onChange(event.target.value)} placeholder="Paste the job description or enter a job URL..." /></label><p className="ats-job-helper"><DashboardIcon name="link" size={13} /> Paste the job requirements you want to compare against.</p><div className="ats-role-chips"><span>Sample roles:</span>{Object.keys(roles).map((role) => <button type="button" key={role} onClick={() => onRoleSelect(roles[role])}>{role}</button>)}</div></div>;
}
