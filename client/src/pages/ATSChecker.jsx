import { useState } from "react";
import ATSCard from "../components/ATSCard.jsx";
import { DashboardScore } from "./ResumeAnalyzer.jsx";
import { api, readFileAsDataUrl } from "../services/api.js";

export default function ATSChecker() {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);

  async function analyze(event) {
    event.preventDefault();
    setLoading(true);
    const fileData = file ? await readFileAsDataUrl(file) : "";
    try {
      setReport(await api("/ats/analyze", { method: "POST", body: { fileName: file?.name, fileType: file?.type, fileData, jobDescription } }));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={analyze} className="glass rounded-lg p-5">
        <h2 className="text-xl font-semibold">ATS Match Analysis</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <input type="file" accept="application/pdf" onChange={(event) => setFile(event.target.files[0])} className="rounded-lg border border-dashed border-white/20 bg-white/5 p-5 text-sm" />
          <textarea required rows="8" value={jobDescription} onChange={(event) => setJobDescription(event.target.value)} placeholder="Paste job description..." className="rounded-lg border border-white/10 bg-white/5 p-4 outline-none focus:border-primary" />
        </div>
        <button className="mt-4 rounded-lg bg-primary px-5 py-3 font-semibold text-slate-950" disabled={loading}>{loading ? "Checking..." : "Analyze Match"}</button>
      </form>
      {report && (
        <div className="space-y-5">
          <DashboardScore label="ATS Score" score={report.atsScore} />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
            <ATSCard title="Skill Match">{report.skillMatch}%</ATSCard>
            <ATSCard title="Matched Keywords">{(report.matchedKeywords || []).join(", ")}</ATSCard>
            <ATSCard title="Missing Keywords">{(report.missingKeywords || []).join(", ")}</ATSCard>
            <ATSCard title="Recommendations"><ul className="space-y-2">{(report.recommendations || []).map((item) => <li key={item}>{item}</li>)}</ul></ATSCard>
          </div>
        </div>
      )}
    </div>
  );
}
