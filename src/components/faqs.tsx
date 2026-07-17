export function FAQ({ items }: { items: { question: string; answer: string }[] }) {
  return (
    <div className="space-y-4">
      {items.map((item) => (
        <details key={item.question} className="glass rounded-2xl p-5">
          <summary className="cursor-pointer list-none text-lg font-medium text-white">{item.question}</summary>
          <p className="mt-3 text-sm leading-7 text-slate-300">{item.answer}</p>
        </details>
      ))}
    </div>
  );
}
