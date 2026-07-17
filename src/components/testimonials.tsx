import { Card } from "@/components/ui/card";

const testimonials = [
  { name: "Aarav", company: "Growth Studio", quote: "Sharp strategy, premium execution, and clear growth outcomes." },
  { name: "Nisha", company: "Local Service Brand", quote: "Our lead flow became more consistent and much easier to manage." }
];

export function Testimonials() {
  return (
    <div className="grid gap-6 lg:grid-cols-2">
      {testimonials.map((item) => (
        <Card key={item.name} className="space-y-4">
          <div className="h-12 w-12 rounded-full bg-gradient-to-br from-cyan-400 to-indigo-500" />
          <p className="text-slate-200">“{item.quote}”</p>
          <div>
            <div className="font-semibold text-white">{item.name}</div>
            <div className="text-sm text-slate-400">{item.company}</div>
          </div>
        </Card>
      ))}
    </div>
  );
}
