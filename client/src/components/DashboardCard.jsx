export default function DashboardCard({ label, value, hint }) {
  return (
    <div className="glass rounded-lg p-5 transition hover:-translate-y-1 hover:border-primary/50">
      <p className="text-sm text-slate-400">{label}</p>
      <p className="mt-3 text-3xl font-semibold">{value}</p>
      {hint && <p className="mt-2 text-sm text-slate-400">{hint}</p>}
    </div>
  );
}
