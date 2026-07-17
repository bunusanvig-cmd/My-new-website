import { notFound } from "next/navigation";
import { services } from "@/data/services";
import { Section } from "@/components/ui/section";
import { MiniHero } from "@/components/hero-mini";
import { Card } from "@/components/ui/card";
import { FAQ } from "@/components/faqs";
import { PricingCard } from "@/components/data-cards";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export default async function ServiceDetailsPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const service = services.find((item) => item.slug === slug);
  if (!service) return notFound();

  return (
    <>
      <MiniHero title={service.title} description={service.description} ctaHref="/book-consultation" ctaLabel="Book Consultation" />
      <Section>
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <Card>
            <h2 className="text-2xl font-semibold text-white">Overview</h2>
            <p className="mt-4 text-slate-300">{service.description}</p>
          </Card>
          <Card>
            <h2 className="text-2xl font-semibold text-white">Benefits</h2>
            <div className="mt-4 space-y-2 text-slate-300">{service.benefits.map((item) => <div key={item}>• {item}</div>)}</div>
          </Card>
          <Card>
            <h2 className="text-2xl font-semibold text-white">Process</h2>
            <div className="mt-4 space-y-2 text-slate-300">{service.process.map((item) => <div key={item}>• {item}</div>)}</div>
          </Card>
          <Card>
            <h2 className="text-2xl font-semibold text-white">Tools Used</h2>
            <div className="mt-4 space-y-2 text-slate-300">{service.tools.map((item) => <div key={item}>• {item}</div>)}</div>
          </Card>
        </div>
      </Section>
      <Section className="bg-white/[0.02]">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[1.1fr,0.9fr]">
            <Card>
              <h2 className="text-2xl font-semibold text-white">FAQs</h2>
              <div className="mt-6"><FAQ items={service.faq} /></div>
            </Card>
            <div className="space-y-6">
              <PricingCard title={service.title} price={service.pricing} items={service.benefits} />
              <Card>
                <h2 className="text-2xl font-semibold text-white">CTA</h2>
                <p className="mt-3 text-slate-300">Ready to move forward with a tailored strategy?</p>
                <div className="mt-6"><Button href="/book-consultation">Book Consultation</Button></div>
              </Card>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
