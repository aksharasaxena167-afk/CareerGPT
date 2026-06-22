import { useState } from "react";
import ResumeCard from "../components/ResumeCard.jsx";
import { api, readFileAsDataUrl } from "../services/api.js";

export default function ResumeAnalyzer() {
  const [file, setFile] = useState(null);
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);

  async function analyze(event) {
    event.preventDefault();
    if (!file) return;
    setLoading(true);
    const fileData = await readFileAsDataUrl(file);
    try {
      setReport(await api("/resume/analyze", { method: "POST", body: { fileName: file.name, fileType: file.type, fileData } }));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={analyze} className="glass rounded-lg p-5">
        <h2 className="text-xl font-semibold">Upload Resume PDF</h2>
        <input type="file" accept="application/pdf" onChange={(event) => setFile(event.target.files[0])} className="mt-5 w-full rounded-lg border border-dashed border-white/20 bg-white/5 p-6 text-sm" />
        <button className="mt-4 rounded-lg bg-primary px-5 py-3 font-semibold text-slate-950" disabled={loading}>{loading ? "Analyzing..." : "Analyze Resume"}</button>
      </form>
      {report && (
        <div className="space-y-5">
          <DashboardScore label="Resume Score" score={report.score} />
          <div className="grid gap-4 md:grid-cols-3">
            <ResumeCard title="Strengths" items={report.strengths} />
            <ResumeCard title="Weaknesses" items={report.weaknesses} />
            <ResumeCard title="Suggestions" items={report.suggestions} />
          </div>
        </div>
      )}
    </div>
  );
}

export function DashboardScore({ label, score }) {
  return (
    <div className="glass rounded-lg p-5">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-2 text-5xl font-bold text-primary">{score}<span className="text-xl text-slate-400">/100</span></p>
    </div>
  );
}
