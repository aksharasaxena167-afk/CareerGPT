import { useState } from "react";
import RoadmapCard from "../components/RoadmapCard.jsx";
import { api } from "../services/api.js";

export default function LearningRoadmap() {
  const [targetRole, setTargetRole] = useState("");
  const [roadmap, setRoadmap] = useState(null);
  const [loading, setLoading] = useState(false);

  async function generate(event) {
    event.preventDefault();
    setLoading(true);
    try {
      setRoadmap(await api("/roadmaps/generate", { method: "POST", body: { targetRole } }));
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={generate} className="glass rounded-lg p-5">
        <h2 className="text-xl font-semibold">Target Role</h2>
        <div className="mt-4 flex gap-3">
          <input value={targetRole} onChange={(event) => setTargetRole(event.target.value)} placeholder="Full Stack Developer" className="flex-1 rounded-lg border border-white/10 bg-white/5 px-4 py-3 outline-none focus:border-primary" required />
          <button className="rounded-lg bg-primary px-5 font-semibold text-slate-950" disabled={loading}>{loading ? "Building..." : "Generate"}</button>
        </div>
      </form>
      {roadmap?.roadmapData && (
        <div className="space-y-5">
          {["Beginner", "Intermediate", "Advanced"].map((stage) => <RoadmapCard key={stage} stage={stage} data={roadmap.roadmapData[stage.toLowerCase()] || {}} />)}
        </div>
      )}
    </div>
  );
}
