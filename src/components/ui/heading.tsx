import { cn } from "@/lib/utils";

export function Heading({
  eyebrow,
  title,
  description,
  center = false,
  className
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  center?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("max-w-3xl space-y-4", center && "mx-auto text-center", className)}>
      {eyebrow ? <p className="text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">{eyebrow}</p> : null}
      <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">{title}</h2>
      {description ? <p className="text-base leading-7 text-slate-300">{description}</p> : null}
    </div>
  );
}
