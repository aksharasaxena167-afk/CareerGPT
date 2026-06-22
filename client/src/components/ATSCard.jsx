export default function ATSCard({ title, children }) {
  return (
    <div className="glass rounded-lg p-5">
      <h3 className="text-lg font-semibold">{title}</h3>
      <div className="mt-4 text-sm text-slate-300">{children}</div>
    </div>
  );
}
