export default function RoadmapCard({ stage, data }) {
  return (
    <div className="relative pl-8">
      <div className="absolute left-0 top-2 h-full w-px bg-primary/30" />
      <div className="absolute left-[-7px] top-2 h-4 w-4 rounded-full border-2 border-primary bg-navy" />
      <div className="glass rounded-lg p-5">
        <h3 className="text-xl font-semibold text-primary">{stage}</h3>
        <p className="mt-2 text-sm text-slate-300">{data.timeline}</p>
        <div className="mt-4 grid gap-3 md:grid-cols-3">
          <div>
            <p className="text-sm font-semibold">Skills</p>
            <p className="mt-1 text-sm text-slate-400">{(data.skills || []).join(", ")}</p>
          </div>
          <div>
            <p className="text-sm font-semibold">Technologies</p>
            <p className="mt-1 text-sm text-slate-400">{(data.technologies || []).join(", ")}</p>
          </div>
          <div>
            <p className="text-sm font-semibold">Projects</p>
            <p className="mt-1 text-sm text-slate-400">{(data.projects || []).join(", ")}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
