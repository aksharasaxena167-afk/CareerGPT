import { useState } from "react";
import { api } from "../services/api.js";

export default function ProjectIdeasGenerator() {
  const [skills, setSkills] = useState("");
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);

  async function generate(event) {
    event.preventDefault();
    setLoading(true);
    try {
      setData(await api("/projects/generate", { method: "POST", body: { skills } }));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={generate} className="glass rounded-lg p-5">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-primary">Project Ideas Generator</p>
        <h2 className="mt-2 text-xl font-semibold">Discover Portfolio-Worthy Project Ideas</h2>
        <p className="mt-2 max-w-2xl text-sm text-slate-400">
          Discover portfolio-worthy project ideas tailored to your target role and skill level.
        </p>
        <p className="mt-1 max-w-2xl text-sm text-slate-500">
          Enter your current skills, target role, and experience level to receive project ideas and recommendations.
        </p>
        <textarea
          value={skills}
          onChange={(event) => setSkills(event.target.value)}
          placeholder="Example: React, Node.js, MongoDB. Target role: Full Stack Developer. Skill level: Intermediate."
          rows="5"
          className="mt-4 w-full rounded-lg border border-white/10 bg-white/5 p-4 outline-none focus:border-primary"
          required
        />
        <button className="mt-4 rounded-lg bg-primary px-5 py-3 font-semibold text-slate-950" disabled={loading}>
          {loading ? "Finding Ideas..." : "Generate Project Ideas"}
        </button>
      </form>
      {!data?.projects && (
        <div className="glass rounded-lg p-5 text-sm text-slate-400">
          Your tailored project ideas and resume-focused recommendations will appear here.
        </div>
      )}
      {data?.projects && (
        <div className="grid gap-4 lg:grid-cols-3">
          {["beginner", "intermediate", "advanced"].map((level) => (
            <section key={level} className="space-y-4">
              <h2 className="text-xl font-semibold capitalize">{level}</h2>
              {(data.projects[level] || []).map((project) => (
                <article key={project.title} className="glass rounded-lg p-5">
                  <p className="text-sm text-primary">{project.difficultyLevel || project.difficulty}</p>
                  <h3 className="mt-2 text-lg font-semibold">{project.title}</h3>
                  <ProjectDetail label="Problem Statement" value={project.problemStatement || project.description} />
                  <ProjectList label="Key Features" items={project.keyFeatures || project.features} />
                  <ProjectList label="Recommended Tech Stack" items={project.recommendedTechStack || project.techStack} />
                  <ProjectDetail label="Difficulty Level" value={project.difficultyLevel || project.difficulty} />
                  <ProjectList label="Skills Learned" items={project.skillsLearned || project.learningOutcomes} />
                  <ProjectDetail label="Why It Stands Out On A Resume" value={project.resumeImpact || project.whyItStandsOutOnAResume} />
                </article>
              ))}
            </section>
          ))}
        </div>
      )}
    </div>
  );
}

function ProjectDetail({ label, value }) {
  if (!value) return null;
  return (
    <div className="mt-4">
      <p className="text-sm font-semibold text-white">{label}</p>
      <p className="mt-1 text-sm leading-6 text-slate-400">{value}</p>
    </div>
  );
}

function ProjectList({ label, items = [] }) {
  if (!items.length) return null;
  return (
    <div className="mt-4">
      <p className="text-sm font-semibold text-white">{label}</p>
      <ul className="mt-2 space-y-2 text-sm text-slate-400">
        {items.map((item) => (
          <li key={item} className="rounded-md bg-white/5 px-3 py-2">{item}</li>
        ))}
      </ul>
    </div>
  );
}
