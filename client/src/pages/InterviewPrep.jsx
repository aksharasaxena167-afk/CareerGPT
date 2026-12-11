import { useState } from "react";
import { api } from "../services/api.js";
import DashboardIcon from "../components/dashboard/DashboardIcon.jsx";

const tracks = [
  { name: "Technical & DSA", description: "Code challenges, algorithmic reasoning", icon: "target" },
  { name: "System Design", description: "Architecture, scalability, trade-offs", icon: "roadmap" },
  { name: "Behavioral (STAR)", description: "Leadership, teamwork, problem-solving", icon: "chat" }
];

function SelectionButton({ selected, children, onClick, className = "" }) {
  return <button type="button" onClick={onClick} className={`interview-choice ${selected ? "is-selected" : ""} ${className}`}>{children}</button>;
}

function ReadinessCard() {
  return <article className="interview-dashboard-card"><div className="interview-card-heading"><div><p className="interview-eyebrow">Progress</p><h2>Your Preparation Readiness</h2></div></div><div className="interview-readiness-empty"><div className="interview-empty-icon"><DashboardIcon name="interview" size={22} /></div><p>Complete a practice session to see your readiness.</p><small>Your technical, behavioral, and system design progress will appear here.</small></div></article>;
}

function PracticeQuestion({ question, index }) {
  return <article className="interview-question-card"><div className="interview-question-top"><span className="interview-question-number">{String(index + 1).padStart(2, "0")}</span><span className="interview-question-type">{question.type || "Interview question"}</span></div><h3>{question.question}</h3><details><summary>View sample answer &amp; guidance</summary><div className="interview-answer-copy"><p><strong>Sample answer</strong>{question.sampleAnswer}</p><p><strong>Why it matters</strong>{question.explanation}</p><p className="interview-tip"><strong>Coach tip</strong>{question.tip}</p></div></details></article>;
}

export default function InterviewPrep() {
  const [role, setRole] = useState("");
  const [track, setTrack] = useState(tracks[0].name);
  const [level, setLevel] = useState("Mid-Level");
  const [benchmark, setBenchmark] = useState("Role-aligned benchmark");
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const recommendations = [
    `${track} questions for ${role.trim() || "your target role"}`,
    track === "Behavioral (STAR)" ? "Tell me about a challenging project" : "Explain a recent technical trade-off"
  ];

  async function generate() {
    const targetRole = role.trim();
    if (!targetRole) {
      setError("Enter a target role before starting the practice session.");
      return;
    }
    setLoading(true);
    setError("");
    try {
      const roleContext = `${targetRole}. Interview track: ${track}. Experience level: ${level}. Benchmark: ${benchmark}. Practice mode: Text & Code Sandbox only.`;
      setSession(await api("/interviews/generate", { method: "POST", body: { role: roleContext } }));
    } catch (requestError) {
      setError(requestError.message || "Unable to start the practice session.");
    } finally {
      setLoading(false);
    }
  }

  return <div className="interview-page"><div className="interview-layout">
    <main className="interview-workspace">
      <article className="interview-config-card"><div className="interview-card-heading"><div><p className="interview-eyebrow">Practice workspace</p><h1>Configure Your Mock Interview</h1><p>Select a target role, interview track, and difficulty to launch a focused text-based interview simulation.</p></div></div>
        <div className="interview-role-input"><label htmlFor="target-role">Enter Your Target Role</label><input id="target-role" value={role} onChange={(event) => { setRole(event.target.value); if (error) setError(""); }} placeholder="e.g., Software Engineer, Data Engineer, AI Engineer, Product Manager, Cybersecurity Engineer..." /></div>
        <fieldset className="interview-fieldset"><legend>Choose Interview Track</legend><div className="interview-track-grid">{tracks.map((item) => <SelectionButton key={item.name} selected={track === item.name} onClick={() => setTrack(item.name)} className="interview-track-card"><span className="interview-choice-icon"><DashboardIcon name={item.icon} size={17} /></span><span className="interview-choice-content"><strong>{item.name}</strong><small>{item.description}</small></span></SelectionButton>)}</div></fieldset>
        <fieldset className="interview-fieldset interview-preferences"><legend>Session Preferences</legend><div className="interview-preference-row"><span>Experience level</span><div className="interview-segmented">{["Grad / Junior", "Mid-Level", "Senior"].map((item) => <SelectionButton key={item} selected={level === item} onClick={() => setLevel(item)}>{item}</SelectionButton>)}</div></div><div className="interview-preference-row"><span>Practice mode</span><div className="interview-mode-note"><DashboardIcon name="chat" size={17} /> Text &amp; Code Sandbox only</div></div><div className="interview-preference-row"><label htmlFor="interview-benchmark">Benchmark</label><select id="interview-benchmark" value={benchmark} onChange={(event) => setBenchmark(event.target.value)}><option>Role-aligned benchmark</option><option>Product company benchmark</option><option>Startup benchmark</option></select></div></fieldset>
        {error && <p className="interview-error" role="alert">{error}</p>}<div className="interview-config-footer"><span>Your selections are sent with the request.</span><button type="button" onClick={generate} className="interview-primary-button" disabled={loading}><DashboardIcon name="sparkle" size={17} />{loading ? "Preparing session..." : "Start Practice Session"}</button></div>
      </article>
      {session?.questions?.length > 0 && <section className="interview-results" id="practice-questions"><div className="interview-results-heading"><div><p className="interview-eyebrow">Session ready</p><h2>{role.trim()} practice questions</h2><p>Answer each question in your own words, then expand the guidance for a reference answer.</p></div><a href="#practice-questions">{session.questions.length} questions</a></div><div className="interview-question-grid">{session.questions.map((question, index) => <PracticeQuestion key={`${question.question}-${index}`} question={question} index={index} />)}</div></section>}
    </main>
    <aside className="interview-sidebar"><ReadinessCard /><article className="interview-dashboard-card"><div className="interview-card-heading"><div><p className="interview-eyebrow">Based on your selections</p><h2>Recommended Mock Sessions</h2></div></div><div className="interview-recommendation-list">{recommendations.map((topic) => <button type="button" key={topic} onClick={() => { setError(""); document.getElementById("target-role")?.focus(); }}><span>{topic}</span><DashboardIcon name="arrow" size={17} /></button>)}</div></article><article className="interview-dashboard-card" id="session-history"><div className="interview-card-heading"><div><p className="interview-eyebrow">Saved practice</p><h2>Recent Sessions</h2></div><a href="#session-history">View history</a></div>{session ? <div className="interview-session-item"><span className="interview-session-icon"><DashboardIcon name="interview" size={17} /></span><div><strong>{session.role?.split(".")[0] || role.trim()}</strong><small>Just completed · Questions ready to review</small></div></div> : <div className="interview-history-empty"><DashboardIcon name="history" size={22} /><p>Your completed sessions will appear here.</p><small>Start a practice session to build your history.</small></div>}</article></aside>
  </div></div>;
}
