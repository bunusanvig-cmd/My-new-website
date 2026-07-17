import { Card } from "@/components/ui/card";

const logos = ["SaaS", "Ecommerce", "Healthcare", "FinTech", "Agencies", "Local Brands"];

export function ClientLogos() {
  return (
    <div className="mx-auto mt-4 grid max-w-7xl grid-cols-2 gap-4 px-4 sm:grid-cols-3 lg:grid-cols-6 lg:px-8">
      {logos.map((logo) => (
        <Card key={logo} className="py-5 text-center text-sm font-medium text-slate-300">
          {logo}
        </Card>
      ))}
    </div>
  );
}
