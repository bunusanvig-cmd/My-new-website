import { MiniHero } from "@/components/hero-mini";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { site } from "@/constants/site";

export default function PrivacyPolicyPage() {
  return (
    <>
      <MiniHero title="Privacy Policy" description="How your information is handled on this site." />
      <Section>
        <div className="mx-auto max-w-4xl">
          <Card className="space-y-4 text-slate-300">
            <p>We collect submitted form details only to respond to inquiries and consultation requests.</p>
            <p>Data is used for communication, service delivery, and site improvement.</p>
            <p>For questions, contact {site.email}.</p>
          </Card>
        </div>
      </Section>
    </>
  );
}
