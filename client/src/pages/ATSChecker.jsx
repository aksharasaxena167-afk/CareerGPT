import { useState } from "react";
import { api, readFileAsDataUrl } from "../services/api.js";
import ATSUploadCard from "../components/ats/ATSUploadCard.jsx";
import ATSJobDescription from "../components/ats/ATSJobDescription.jsx";
import ATSOverview from "../components/ats/ATSOverview.jsx";
import ATSResults from "../components/ats/ATSResults.jsx";

const MAX_FILE_SIZE = 12 * 1024 * 1024;

export default function ATSChecker() {
  const [file, setFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function chooseFile(nextFile) {
    setError("");
    if (!nextFile) return;
    const isPdf = nextFile.type === "application/pdf" || nextFile.name.toLowerCase().endsWith(".pdf");
    if (!isPdf) { setFile(null); setError("Please choose a PDF file. The current ATS service accepts PDF resumes."); return; }
    if (nextFile.size > MAX_FILE_SIZE) { setFile(null); setError("This file is larger than 12 MB. Please choose a smaller PDF."); return; }
    setFile(nextFile); setReport(null);
  }

  async function analyze(event) {
    event.preventDefault();
    if (!jobDescription.trim()) { setError("Paste a job description before analyzing the match."); return; }
    setLoading(true); setError("");
    try { const fileData = file ? await readFileAsDataUrl(file) : ""; setReport(await api("/ats/analyze", { method: "POST", body: { fileName: file?.name, fileType: file?.type || "", fileData, jobDescription: jobDescription.trim() } })); }
    catch (err) { setError(err.message || "Unable to analyze this match. Please try again."); }
    finally { setLoading(false); }
  }

  return <div className="ats-page"><form className="ats-analysis-card" onSubmit={analyze}><div className="ats-analysis-heading"><div><p className="ats-overline">COMPARE &amp; IMPROVE</p><h2>ATS Match Analysis</h2></div><span className="ats-analysis-mark">✦</span></div><div className="ats-analysis-grid"><ATSUploadCard file={file} onFile={chooseFile} onRemove={() => { setFile(null); setReport(null); }} error={error && !jobDescription.trim() ? error : ""} /><ATSJobDescription value={jobDescription} onChange={(value) => { setJobDescription(value); setError(""); }} onRoleSelect={(value) => { setJobDescription(value); setError(""); }} /></div><div className="ats-analysis-footer">{error && jobDescription.trim() && <p className="ats-error">{error}</p>}<button className="ats-analyze-button" disabled={loading || !jobDescription.trim()}>{loading ? <><span className="ats-button-spinner" /> Analyzing match...</> : <>Analyze Match <span>✦</span></>}</button></div></form><section id="recent-scans" className="ats-lower-grid"><ATSOverview /><section className="ats-history-card"><p className="ats-overline">YOUR WORKSPACE</p><div className="ats-history-heading"><h2>Recent ATS Scans</h2><span>0 saved</span></div><div className="ats-history-empty"><div><DashboardIconFallback /></div><p>Your saved ATS scans will appear here.</p><small>Completed analyses will be available here for quick reference.</small></div></section></section>{report && <ATSResults report={report} />}</div>;
}

function DashboardIconFallback() { return <span className="ats-empty-icon">⌁</span>; }
