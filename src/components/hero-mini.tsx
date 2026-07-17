import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export function MiniHero({ title, description, ctaHref, ctaLabel }: { title: string; description: string; ctaHref?: string; ctaLabel?: string }) {
  return (
    <section className="px-4 pt-14 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Card className="overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/10 via-transparent to-indigo-500/10" />
          <div className="relative space-y-5">
            <p className="text-sm uppercase tracking-[0.28em] text-cyan-300">Digital DK</p>
            <h1 className="text-4xl font-semibold text-white sm:text-5xl">{title}</h1>
            <p className="max-w-3xl text-slate-300">{description}</p>
            {ctaHref ? <Button href={ctaHref}>{ctaLabel}</Button> : null}
          </div>
        </Card>
      </div>
    </section>
  );
}
