import { MiniHero } from "@/components/hero-mini";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { services } from "@/data/services";
import { ServicesShowcase } from "@/components/services-showcase";

export default function ServicesPage() {
  return (
    <>
      <MiniHero title="Services" description="A premium menu of AI, marketing, and conversion services designed for sustainable growth." />
      <Section>
        <div className="mx-auto max-w-7xl">
          <Heading eyebrow="All Services" title="Everything we can build together" />
          <div className="mt-10">
            <ServicesShowcase services={services} />
          </div>
        </div>
      </Section>
    </>
  );
}
