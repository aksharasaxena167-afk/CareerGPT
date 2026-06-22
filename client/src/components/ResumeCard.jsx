export default function ResumeCard({ title, items = [] }) {
  return (
    <div className="glass rounded-lg p-5">
      <h3 className="text-lg font-semibold">{title}</h3>
      <ul className="mt-4 space-y-2 text-sm text-slate-300">
        {items.map((item, index) => (
          <li key={`${item}-${index}`} className="rounded-md bg-white/5 px-3 py-2">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
