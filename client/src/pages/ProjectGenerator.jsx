import { useState } from "react";
import { api } from "../services/api.js";

export default function ProjectGenerator() {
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
        <h2 className="text-xl font-semibold">Current Skills</h2>
        <textarea value={skills} onChange={(event) => setSkills(event.target.value)} placeholder="HTML, CSS, JavaScript, React" rows="5" className="mt-4 w-full rounded-lg border border-white/10 bg-white/5 p-4 outline-none focus:border-primary" required />
        <button className="mt-4 rounded-lg bg-primary px-5 py-3 font-semibold text-slate-950" disabled={loading}>{loading ? "Generating..." : "Generate Projects"}</button>
      </form>
      {data?.projects && (
        <div className="grid gap-4 lg:grid-cols-3">
          {["beginner", "intermediate", "advanced"].map((level) => (
            <section key={level} className="space-y-4">
              <h2 className="text-xl font-semibold capitalize">{level}</h2>
              {(data.projects[level] || []).map((project) => (
                <article key={project.title} className="glass rounded-lg p-5">
                  <p className="text-sm text-primary">{project.difficulty}</p>
                  <h3 className="mt-2 text-lg font-semibold">{project.title}</h3>
                  <p className="mt-3 text-sm text-slate-400">{project.description}</p>
                  <p className="mt-3 text-sm text-slate-300">Tech: {(project.techStack || []).join(", ")}</p>
                  <ul className="mt-3 space-y-2 text-sm text-slate-400">{(project.learningOutcomes || []).map((item) => <li key={item}>{item}</li>)}</ul>
                </article>
              ))}
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
