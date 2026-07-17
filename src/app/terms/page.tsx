import { MiniHero } from "@/components/hero-mini";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";

export default function TermsPage() {
  return (
    <>
      <MiniHero title="Terms & Conditions" description="Simple terms for using this website and service information." />
      <Section>
        <div className="mx-auto max-w-4xl">
          <Card className="space-y-4 text-slate-300">
            <p>Content is provided for informational purposes and may be updated without notice.</p>
            <p>Submitting a form does not guarantee a service agreement until confirmed directly.</p>
          </Card>
        </div>
      </Section>
    </>
  );
}
