import { MiniHero } from "@/components/hero-mini";
import { Section } from "@/components/ui/section";
import { ContactForm } from "@/components/forms/contact-form";
import { Card } from "@/components/ui/card";
import { Linkedin, Instagram, Twitter } from "lucide-react";
import { site } from "@/constants/site";

export default function ContactPage() {
  return (
    <>
      <MiniHero title="Contact" description="Start a conversation about AI marketing, SEO, automation, or a complete growth system." />
      <Section>
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.95fr,1.05fr]">
          <Card className="space-y-4">
            <div className="text-sm uppercase tracking-[0.28em] text-cyan-300">Business Information</div>
            <p className="text-slate-300">{site.email}</p>
            <p className="text-slate-300">9805835865</p>
            <p className="text-slate-300">Butwal, Nepal</p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" aria-label="LinkedIn" className="rounded-full border border-white/10 p-2 text-slate-300 hover:text-white"><Linkedin className="h-4 w-4" /></a>
              <a href="#" aria-label="Instagram" className="rounded-full border border-white/10 p-2 text-slate-300 hover:text-white"><Instagram className="h-4 w-4" /></a>
              <a href="#" aria-label="Twitter" className="rounded-full border border-white/10 p-2 text-slate-300 hover:text-white"><Twitter className="h-4 w-4" /></a>
            </div>
            <div className="mt-6 rounded-3xl border border-dashed border-white/15 p-8 text-center text-slate-400">Google Maps Placeholder</div>
          </Card>
          <ContactForm />
        </div>
      </Section>
    </>
  );
}
