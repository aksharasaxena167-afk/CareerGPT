import { useMemo, useState } from "react";
import { api } from "../services/api.js";
import ProjectGeneratorCard from "../components/projects/ProjectGeneratorCard.jsx";
import ProjectBlueprintCard from "../components/projects/ProjectBlueprintCard.jsx";

const savedKey = "careergpt_saved_projects";

function readSaved() {
  try { return JSON.parse(localStorage.getItem(savedKey) || "[]"); } catch { return []; }
}

export default function ProjectIdeasGenerator() {
  const [skills, setSkills] = useState("");
  const [role, setRole] = useState("Full Stack");
  const [level, setLevel] = useState("Intermediate");
  const [selectedTech, setSelectedTech] = useState(["React", "Node.js", "MongoDB"]);
  const [customTech, setCustomTech] = useState(null);
  const [data, setData] = useState(null);
  const [savedProjects, setSavedProjects] = useState(readSaved);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const projects = useMemo(() => ["beginner", "intermediate", "advanced"].flatMap((difficulty) => (data?.projects?.[difficulty] || []).map((project) => ({ ...project, difficultyLevel: project.difficultyLevel || difficulty }))), [data]);

  function toggleTech(tech) { setSelectedTech((current) => current.includes(tech) ? current.filter((item) => item !== tech) : [...current, tech]); }
  function addCustomTech() { if (customTech === null) { setCustomTech(""); return; } const value = customTech.trim(); if (value && !selectedTech.includes(value)) setSelectedTech((current) => [...current, value]); setCustomTech(null); }
  async function generate(event) {
    event.preventDefault();
    const trimmedSkills = skills.trim();
    if (!trimmedSkills && !selectedTech.length) { setError("Add at least one skill or choose a technology first."); return; }
    setLoading(true); setError("");
    const context = [trimmedSkills, `Target role: ${role}`, `Experience level: ${level}`, selectedTech.length ? `Tech stack: ${selectedTech.join(", ")}` : ""].filter(Boolean).join(". ");
    try { setData(await api("/projects/generate", { method: "POST", body: { skills: context } })); } catch (err) { setError(err.message || "Unable to generate project ideas. Please try again."); } finally { setLoading(false); }
  }
  function saveProject(project) { setSavedProjects((current) => { const exists = current.some((item) => item.title === project.title); const next = exists ? current.filter((item) => item.title !== project.title) : [...current, project]; localStorage.setItem(savedKey, JSON.stringify(next)); return next; }); }
  const isSaved = (project) => savedProjects.some((item) => item.title === project.title);

  return <div className="projects-page"><ProjectGeneratorCard skills={skills} setSkills={(value) => { setSkills(value); setError(""); }} role={role} setRole={setRole} level={level} setLevel={setLevel} selectedTech={selectedTech} toggleTech={toggleTech} customTech={customTech} setCustomTech={setCustomTech} addCustomTech={addCustomTech} onGenerate={generate} loading={loading} error={error} /><section id="project-blueprints" className="projects-blueprints"><div className="projects-section-heading"><div><p className="projects-overline">PERSONALIZED RECOMMENDATIONS</p><h2>Tailored Project Blueprints</h2><p>Explore recommended project ideas based on your skills and career goals.</p></div>{savedProjects.length > 0 && <span className="projects-saved-count">{savedProjects.length} saved idea{savedProjects.length === 1 ? "" : "s"}</span>}</div>{projects.length ? <div className="projects-blueprint-grid">{projects.map((project, index) => <ProjectBlueprintCard key={`${project.title}-${index}`} project={project} category={role} saved={isSaved(project)} onSave={saveProject} />)}</div> : <div className="projects-empty-state"><div className="projects-empty-icon">✦</div><h3>Your tailored project ideas will appear here.</h3><p>Choose a role, experience level, and technology—or describe your interests—to generate recommendations.</p></div>}</section></div>;
}
