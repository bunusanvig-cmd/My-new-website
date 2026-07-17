import { Hero } from "@/components/hero";
import { ClientLogos } from "@/components/client-logos";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { services } from "@/data/services";
import { projects } from "@/data/portfolio";
import { blogPosts } from "@/data/blog";
import { ServiceCard, ProjectCard, BlogCard } from "@/components/data-cards";
import { Testimonials } from "@/components/testimonials";
import { FAQSection } from "@/components/faq-section";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { site } from "@/constants/site";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ClientLogos />

      <Section>
        <div className="mx-auto grid max-w-7xl gap-16">
          <Heading eyebrow="About Preview" title="A premium partner for AI-led growth" description={`${site.owner} helps brands turn marketing into a measurable growth engine.`} />
          <div className="grid gap-6 lg:grid-cols-3">
            <Card className="lg:col-span-2">
              <p className="text-slate-300">We combine strategy, design, automation, and performance marketing to build systems that move faster than traditional teams.</p>
            </Card>
            <Card>
              <div className="text-sm uppercase tracking-[0.28em] text-cyan-300">Focus</div>
              <div className="mt-3 text-xl text-white">AI, SEO, automation, and conversion.</div>
            </Card>
          </div>
        </div>
      </Section>

      <Section className="bg-white/[0.02]">
        <div className="mx-auto max-w-7xl">
          <Heading eyebrow="Services" title="Built for visibility, automation, and revenue" />
          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => <ServiceCard key={service.slug} service={service} />)}
          </div>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-7xl">
          <Heading eyebrow="Portfolio" title="Case studies with real business impact" />
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {projects.map((project) => <ProjectCard key={project.title} project={project} />)}
          </div>
        </div>
      </Section>

      <Section className="bg-white/[0.02]">
        <div className="mx-auto max-w-7xl">
          <Heading eyebrow="Testimonials" title="Clients value clarity and momentum" />
          <div className="mt-10">
            <Testimonials />
          </div>
        </div>
      </Section>

      <Section>
        <div className="mx-auto max-w-7xl">
          <Heading eyebrow="Blog" title="Practical ideas for modern growth teams" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {blogPosts.map((post) => <BlogCard key={post.slug} post={post} />)}
          </div>
        </div>
      </Section>

      <FAQSection />

      <Section>
        <div className="mx-auto max-w-7xl">
          <Card className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
            <div>
              <div className="text-sm uppercase tracking-[0.28em] text-cyan-300">Ready to grow?</div>
              <div className="mt-2 text-2xl font-semibold text-white">Let’s build a smarter marketing system for your business.</div>
            </div>
            <Button href="/book-consultation">Book Consultation</Button>
          </Card>
        </div>
      </Section>
    </>
  );
}
