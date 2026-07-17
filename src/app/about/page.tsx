import { MiniHero } from "@/components/hero-mini";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { Card } from "@/components/ui/card";
import { Timeline } from "@/components/timeline";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const milestones = [
  { year: "2018", title: "Started in digital marketing", description: "Built foundational experience in campaigns, content, and analytics." },
  { year: "2021", title: "Expanded into automation", description: "Focused on systems that improve conversion and save time." },
  { year: "2026", title: "AI growth consulting", description: "Help brands move faster with AI-first marketing operations." }
];

export default function AboutPage() {
  return (
    <>
      <MiniHero title="About Digital DK" description="A premium introduction to the person behind the strategy, systems, and growth work." />
      <Section>
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
          <Card className="min-h-[340px] bg-[linear-gradient(180deg,rgba(255,255,255,0.04),rgba(255,255,255,0.02))]">
            <div className="flex h-full items-center justify-center rounded-[2rem] border border-dashed border-white/15 text-slate-400">Photo Placeholder</div>
          </Card>
          <div className="space-y-6">
            <Heading eyebrow="Biography" title="Strategic, technical, and growth-minded" description="Dharmendra Kumar Maurya helps businesses use AI and digital marketing to create smarter, more reliable growth." />
            <Card>
              <p className="text-slate-300">Mission: make advanced marketing systems accessible, actionable, and profitable for modern businesses.</p>
            </Card>
            <Card>
              <p className="text-slate-300">Vision: build intelligent, elegant growth engines that feel premium to clients and efficient for operators.</p>
            </Card>
            <div className="flex flex-wrap gap-3">
              <Badge>SEO</Badge>
              <Badge>AI Strategy</Badge>
              <Badge>Automation</Badge>
              <Badge>Performance</Badge>
            </div>
          </div>
        </div>
      </Section>
      <Section className="bg-white/[0.02]">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[1fr,1.2fr]">
          <div className="space-y-4">
            <Heading eyebrow="Skills" title="Core capabilities" />
            <Card>AI marketing strategy</Card>
            <Card>SEO and content architecture</Card>
            <Card>Automation and analytics</Card>
          </div>
          <div>
            <Heading eyebrow="Profile" title="A closer look at the founder" />
            <div className="mt-6">
              <Tabs defaultValue="mission">
                <TabsList>
                  <TabsTrigger value="mission">Mission</TabsTrigger>
                  <TabsTrigger value="vision">Vision</TabsTrigger>
                  <TabsTrigger value="timeline">Timeline</TabsTrigger>
                </TabsList>
                <TabsContent value="mission">
                  <Card className="space-y-3">
                    <div className="text-xs uppercase tracking-[0.28em] text-cyan-300">Mission</div>
                    <p className="text-slate-300">Make advanced AI marketing systems understandable, usable, and profitable for ambitious businesses.</p>
                  </Card>
                </TabsContent>
                <TabsContent value="vision">
                  <Card className="space-y-3">
                    <div className="text-xs uppercase tracking-[0.28em] text-cyan-300">Vision</div>
                    <p className="text-slate-300">Create a premium growth partner experience where strategy, automation, and design work as one system.</p>
                  </Card>
                </TabsContent>
                <TabsContent value="timeline">
                  <Timeline items={milestones} />
                </TabsContent>
              </Tabs>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
