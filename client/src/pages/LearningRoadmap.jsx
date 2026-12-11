import { useState } from "react";
import { api } from "../services/api.js";
import DashboardIcon from "../components/dashboard/DashboardIcon.jsx";

const timeframes = ["3 Months (Accelerated)", "6 Months", "12 Months"];
const commitments = ["10 hrs/week", "20 hrs/week", "Full-Time"];
const levels = ["Beginner", "Intermediate", "Advanced"];
const phaseNames = [["beginner", "Foundation Phase"], ["intermediate", "Applied Skills Phase"], ["advanced", "Career-Ready Phase"]];

function OptionButton({ selected, children, onClick }) {
  return <button type="button" className={`roadmap-option ${selected ? "is-selected" : ""}`} onClick={onClick}>{children}</button>;
}

function RoadmapIllustration() {
  return <div className="roadmap-illustration" aria-hidden="true"><div className="roadmap-glow" /><div className="roadmap-path path-one" /><div className="roadmap-path path-two" /><div className="roadmap-flag flag-one">⚑</div><div className="roadmap-flag flag-two">⚑</div><div className="roadmap-node node-one" /><div className="roadmap-node node-two" /><div className="roadmap-node node-three" /><div className="roadmap-book">▤</div><div className="roadmap-star">✦</div></div>;
}

function PhaseCard({ name, data, index }) {
  const topics = [...(data?.skills || []), ...(data?.technologies || [])].slice(0, 6);
  const milestones = data?.projects || [];
  return <article className="roadmap-phase-card"><div className="roadmap-phase-heading"><span className="roadmap-phase-number">0{index + 1}</span><div><h3>{name}</h3><span>{data?.timeline || "Timeline to be estimated"}</span></div></div><p><strong>Topics</strong> {topics.length ? topics.join(", ") : "No topics returned yet."}</p><p><strong>Practical milestones</strong> {milestones.length ? milestones.join(", ") : "No milestones returned yet."}</p></article>;
}

export default function LearningRoadmap() {
  const [targetRole, setTargetRole] = useState("");
  const [timeframe, setTimeframe] = useState(timeframes[1]);
  const [weeklyCommitment, setWeeklyCommitment] = useState(commitments[0]);
  const [currentLevel, setCurrentLevel] = useState(levels[1]);
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function generate(event) {
    event.preventDefault();
    const role = targetRole.trim();
    if (!role) {
      setError("Enter a target career role before generating a roadmap.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      setRoadmap(await api("/roadmaps/generate", { method: "POST", body: { targetRole: role, timeframe, weeklyCommitment, currentLevel } }));
    } catch (requestError) {
      setError(requestError.message || "Unable to generate your roadmap.");
    } finally {
      setLoading(false);
    }
  }

  const roadmapData = roadmap?.roadmapData || {};
  const activeRole = roadmap?.targetRole || targetRole.trim();
  const hasRoadmap = Boolean(roadmap?.roadmapData);

  return <div className="roadmap-page"><form className="roadmap-create-card" onSubmit={generate}><div className="roadmap-create-copy"><p className="roadmap-eyebrow">Personalized learning plan</p><h1>Create Your Career Learning Roadmap</h1><p className="roadmap-create-description">Set your destination, pace, and current level to build a practical learning path.</p><label htmlFor="roadmap-role">Target Career Role</label><input id="roadmap-role" value={targetRole} onChange={(event) => { setTargetRole(event.target.value); if (error) setError(""); }} placeholder="e.g., Software Engineer, Data Engineer, AI Engineer..." />
      <div className="roadmap-selection-row"><span>Timeframe</span><div>{timeframes.map((item) => <OptionButton key={item} selected={timeframe === item} onClick={() => setTimeframe(item)}>{item}</OptionButton>)}</div></div><div className="roadmap-selection-row"><span>Weekly Commitment</span><div>{commitments.map((item) => <OptionButton key={item} selected={weeklyCommitment === item} onClick={() => setWeeklyCommitment(item)}>{item}</OptionButton>)}</div></div><div className="roadmap-selection-row"><span>Current Level</span><div>{levels.map((item) => <OptionButton key={item} selected={currentLevel === item} onClick={() => setCurrentLevel(item)}>{item}</OptionButton>)}</div></div>{error && <p className="roadmap-error" role="alert">{error}</p>}<button className="roadmap-generate-button" disabled={loading}><DashboardIcon name="sparkle" size={16} />{loading ? "Building your roadmap..." : "Generate Learning Roadmap"}</button></div><RoadmapIllustration /></form>

    <section className="roadmap-progress-section"><div className="roadmap-section-heading"><div><p className="roadmap-eyebrow">Your learning workspace</p><h2>Explore Sample Milestones &amp; Track Progress</h2><p>Review your generated phases and keep your next learning steps in view.</p></div></div><div className="roadmap-preview-grid"><article className="roadmap-preview-card"><div className="roadmap-card-title"><div><p className="roadmap-card-kicker">Roadmap Preview</p><h3>{hasRoadmap ? `${activeRole} (${roadmap.timeframe || timeframe} Roadmap)` : "Your generated roadmap will appear here"}</h3></div>{hasRoadmap && <span className="roadmap-status">Generated</span>}</div>{hasRoadmap ? <div className="roadmap-phase-list">{phaseNames.map(([key, name], index) => <PhaseCard key={key} name={name} data={roadmapData[key]} index={index} />)}</div> : <div className="roadmap-empty-state"><div><DashboardIcon name="roadmap" size={23} /></div><p>Generate a roadmap to see personalized phases, topics, and practical milestones.</p></div>}</article><article className="roadmap-tracks-card"><div className="roadmap-card-title"><div><p className="roadmap-card-kicker">Progress tracking</p><h3>Your Active Learning Tracks</h3></div></div>{hasRoadmap ? <><div className="roadmap-active-track"><div><strong>{activeRole} Track</strong><span>Not started · {roadmap.timeframe || timeframe}</span></div><div className="roadmap-progress-bar"><i style={{ width: "0%" }} /></div><small>Begin with the first foundation milestone.</small></div><div className="roadmap-topic-pills"><span className="pending">○ Topics pending</span><span className="pending">○ Milestones pending</span></div><p className="roadmap-data-note">Progress will update as learning activity is recorded.</p></> : <div className="roadmap-empty-state"><div><DashboardIcon name="target" size={23} /></div><p>Saved learning tracks and progress will appear after you generate a roadmap.</p></div>}</article></div></section>
  </div>;
}
