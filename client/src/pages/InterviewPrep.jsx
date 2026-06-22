import { useState } from "react";
import { api } from "../services/api.js";

const roles = ["Frontend Developer", "Backend Developer", "Full Stack Developer", "Java Developer", "Python Developer", "Software Engineer"];

export default function InterviewPrep() {
  const [role, setRole] = useState(roles[0]);
  const [session, setSession] = useState(null);
  const [loading, setLoading] = useState(false);

  async function generate() {
    setLoading(true);
    try {
      setSession(await api("/interviews/generate", { method: "POST", body: { role } }));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <div className="glass rounded-lg p-5">
        <h2 className="text-xl font-semibold">Select Role</h2>
        <div className="mt-4 flex flex-wrap gap-2">
          {roles.map((item) => <button key={item} onClick={() => setRole(item)} className={`rounded-lg border px-4 py-2 text-sm ${role === item ? "border-primary bg-primary/15 text-primary" : "border-white/10 text-slate-300"}`}>{item}</button>)}
        </div>
        <button onClick={generate} className="mt-5 rounded-lg bg-primary px-5 py-3 font-semibold text-slate-950" disabled={loading}>{loading ? "Generating..." : "Generate Questions"}</button>
      </div>
      {session?.questions?.map((question, index) => (
        <article key={index} className="glass rounded-lg p-5">
          <p className="text-sm text-primary">{question.type}</p>
          <h3 className="mt-2 text-lg font-semibold">{question.question}</h3>
          <p className="mt-4 text-sm text-slate-300"><span className="font-semibold text-white">Sample answer:</span> {question.sampleAnswer}</p>
          <p className="mt-3 text-sm text-slate-400">{question.explanation}</p>
          <p className="mt-3 rounded-lg bg-white/5 p-3 text-sm text-slate-300">{question.tip}</p>
        </article>
      ))}
    </div>
  );
}
