export function Timeline({ items }: { items: { year: string; title: string; description: string }[] }) {
  return (
    <div className="space-y-5">
      {items.map((item) => (
        <div key={item.year + item.title} className="glass rounded-2xl p-5">
          <div className="text-xs uppercase tracking-[0.26em] text-cyan-300">{item.year}</div>
          <div className="mt-2 text-lg font-semibold text-white">{item.title}</div>
          <p className="mt-2 text-sm leading-7 text-slate-300">{item.description}</p>
        </div>
      ))}
    </div>
  );
}
