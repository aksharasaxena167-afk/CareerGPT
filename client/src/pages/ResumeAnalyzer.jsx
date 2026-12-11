import { useState } from "react";
import { api, readFileAsDataUrl } from "../services/api.js";
import ResumeUploadCard from "../components/resume/ResumeUploadCard.jsx";
import ResumePreview from "../components/resume/ResumePreview.jsx";
import ResumeResults from "../components/resume/ResumeResults.jsx";

const MAX_FILE_SIZE = 12 * 1024 * 1024;

export default function ResumeAnalyzer() {
  const [file, setFile] = useState(null);
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function chooseFile(nextFile) {
    setError("");
    if (!nextFile) return;
    const isPdf = nextFile.type === "application/pdf" || nextFile.name.toLowerCase().endsWith(".pdf");
    if (!isPdf) { setFile(null); setError("Please choose a PDF file. The current analysis service accepts PDF resumes."); return; }
    if (nextFile.size > MAX_FILE_SIZE) { setFile(null); setError("This file is larger than 12 MB. Please choose a smaller PDF."); return; }
    setFile(nextFile); setReport(null);
  }

  async function analyze(event) {
    event.preventDefault();
    if (!file) { setError("Choose a PDF resume before analyzing."); return; }
    setLoading(true); setError("");
    try { const fileData = await readFileAsDataUrl(file); setReport(await api("/resume/analyze", { method: "POST", body: { fileName: file.name, fileType: "application/pdf", fileData } })); }
    catch (err) { setError(err.message || "Unable to analyze this resume. Please try again."); }
    finally { setLoading(false); }
  }

  return <div className="resume-page"><section className="resume-top-grid"><ResumeUploadCard file={file} onFile={chooseFile} onRemove={() => { setFile(null); setReport(null); setError(""); }} onAnalyze={analyze} loading={loading} error={error} /><ResumePreview /></section>{report ? <ResumeResults report={report} file={file} onChangeFile={() => { setFile(null); setReport(null); setError(""); }} /> : <ResumeHowItWorks />}</div>;
}

function ResumeHowItWorks() {
  return <section className="resume-how-card"><div className="resume-how-copy"><p className="resume-overline">HOW IT WORKS</p><h2>Three Steps to Career Readiness</h2><div className="resume-steps"><div><b>1.</b><strong>Upload Resume</strong><p>Upload your current resume draft as a PDF.</p></div><div><b>2.</b><strong>Analyze &amp; Score</strong><p>CareerGPT evaluates ATS compatibility, technical skills, and impact.</p></div><div><b>3.</b><strong>Optimize</strong><p>Receive actionable suggestions and keyword improvements.</p></div></div></div><div className="resume-demo"><p className="resume-overline">EXAMPLE TEMPLATES</p><h3>Try a sample resume</h3><p>Use one of these as a starting point for your own upload.</p><div className="resume-sample-list"><div><DashboardIconPlaceholder /> <span>Software Engineer<small>Recent Grad</small></span></div><div><DashboardIconPlaceholder /> <span>Full Stack Developer<small>2+ YOE</small></span></div></div></div></section>;
}

function DashboardIconPlaceholder() { return <span className="resume-sample-icon">▤</span>; }

// Kept as a compatibility export for the existing ATS Checker page.
export function DashboardScore({ label, score }) {
  return <div className="glass rounded-lg p-5"><p className="text-sm text-slate-400">{label}</p><p className="mt-2 text-5xl font-bold text-primary">{score}<span className="text-xl text-slate-400">/100</span></p></div>;
}
