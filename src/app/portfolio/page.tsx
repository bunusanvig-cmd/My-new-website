import { MiniHero } from "@/components/hero-mini";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { projects } from "@/data/portfolio";
import { ProjectCard } from "@/components/data-cards";

export default function PortfolioPage() {
  return (
    <>
      <MiniHero title="Portfolio" description="Selected case studies showing how strategic AI marketing can translate into measurable business impact." />
      <Section>
        <div className="mx-auto max-w-7xl">
          <Heading eyebrow="Case Studies" title="Results-first work" />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {projects.map((project) => <ProjectCard key={project.title} project={project} />)}
          </div>
        </div>
      </Section>
    </>
  );
}
