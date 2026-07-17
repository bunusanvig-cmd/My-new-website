import { MiniHero } from "@/components/hero-mini";
import { Section } from "@/components/ui/section";
import { ConsultationForm } from "@/components/forms/consultation-form";
import { Card } from "@/components/ui/card";

export default function BookConsultationPage() {
  return (
    <>
      <MiniHero title="Book Consultation" description="Tell us about your goals and we’ll shape the best next step for your business." />
      <Section>
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.05fr,0.95fr]">
          <ConsultationForm />
          <Card className="space-y-4">
            <div className="text-sm uppercase tracking-[0.28em] text-cyan-300">What happens next</div>
            <p className="text-slate-300">We review your request, understand the opportunity, and respond with next steps.</p>
            <div className="rounded-3xl border border-dashed border-white/15 p-8 text-center text-slate-400">Success Screen Placeholder</div>
          </Card>
        </div>
      </Section>
    </>
  );
}
