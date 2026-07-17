import { FAQ } from "@/components/faqs";
import { Heading } from "@/components/ui/heading";
import { Section } from "@/components/ui/section";

const faqItems = [
  { question: "What does Digital DK specialize in?", answer: "AI-powered marketing strategy, SEO, automation, and conversion-focused growth systems." },
  { question: "Do you work with businesses outside Nepal?", answer: "Yes. The workflow is designed for remote consulting and global clients." },
  { question: "Can you build and manage campaigns too?", answer: "Yes. Strategy, implementation, and optimization can be handled as a complete service." }
];

export function FAQSection() {
  return (
    <Section>
      <div className="mx-auto max-w-7xl">
        <Heading eyebrow="FAQ" title="Questions we hear most often" description="Clear answers to help you decide whether this approach fits your business." />
        <div className="mt-10">
          <FAQ items={faqItems} />
        </div>
      </div>
    </Section>
  );
}
