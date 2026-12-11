import LandingIcon from "./LandingIcon.jsx";

const preparation = [
  ["Interview Preparation", "Practice role-specific questions", "spark"],
  ["Learning Roadmaps", "Build a focused learning plan", "roadmap"],
  ["Project Ideas", "Turn skills into proof of work", "project"]
];

export default function CareerPreview() {
  return <div className="career-preview" aria-label="Career Intelligence Hub preview">
    <div className="preview-topbar"><div className="preview-brand"><span className="preview-brand-mark">✦</span><span>Career Intelligence Hub</span></div><span className="preview-status"><i /> Preview</span></div>
    <div className="preview-body">
      <div className="preview-heading"><div><p className="preview-kicker">YOUR CAREER TOOLKIT</p><h2>One clear view of what’s next.</h2></div><span className="preview-dots">•••</span></div>
      <div className="preview-grid preview-grid-two">
        <div className="preview-card"><div className="preview-card-icon blue"><LandingIcon name="resume" size={17} /></div><div><p className="preview-label">Resume & ATS</p><p className="preview-value">Ready to analyze</p></div><span className="preview-arrow">↗</span></div>
        <div className="preview-card"><div className="preview-card-icon violet"><LandingIcon name="target" size={17} /></div><div><p className="preview-label">ATS evaluation</p><p className="preview-value">Match your next role</p></div><span className="preview-arrow">↗</span></div>
      </div>
      <p className="preview-section-label">CAREER PREPARATION</p>
      <div className="preview-prep-list">{preparation.map(([title, copy, icon]) => <div className="preview-prep-row" key={title}><div className="preview-card-icon soft"><LandingIcon name={icon} size={16} /></div><div><p className="preview-label">{title}</p><p className="preview-muted">{copy}</p></div><LandingIcon name="arrow" size={16} /></div>)}</div>
      <div className="preview-chat"><div className="preview-chat-icon"><LandingIcon name="chat" size={17} /></div><div><p className="preview-label">AI Career Assistant</p><p className="preview-muted">Ask CareerGPT anything about your career...</p></div><span className="preview-send">↑</span></div>
    </div>
  </div>;
}
