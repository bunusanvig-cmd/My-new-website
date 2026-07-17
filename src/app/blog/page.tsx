import { MiniHero } from "@/components/hero-mini";
import { Section } from "@/components/ui/section";
import { Heading } from "@/components/ui/heading";
import { blogPosts } from "@/data/blog";
import { BlogCard } from "@/components/data-cards";
import { Card } from "@/components/ui/card";
import { NewsletterForm } from "@/components/newsletter-form";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";

export default function BlogPage() {
  return (
    <>
      <MiniHero title="Blog" description="Thoughtful articles on AI, SEO, automation, and high-performance growth systems." />
      <Section>
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-8 lg:grid-cols-[1fr,0.45fr]">
            <Card className="space-y-4">
              <div className="text-sm uppercase tracking-[0.28em] text-cyan-300">Featured Post</div>
              <div className="text-2xl font-semibold text-white">{blogPosts[0].title}</div>
              <p className="text-slate-300">{blogPosts[0].excerpt}</p>
              <Button href={`/blog/${blogPosts[0].slug}`} variant="secondary">
                Read Feature
              </Button>
            </Card>
            <Card>
              <div className="text-sm uppercase tracking-[0.28em] text-cyan-300">Search & Categories</div>
              <p className="mt-3 text-sm text-slate-300">Search, categories, and editorial navigation can be expanded into a CMS later.</p>
            </Card>
          </div>
          <div className="mt-8">
            <Tabs defaultValue="all">
              <TabsList>
                <TabsTrigger value="all">All</TabsTrigger>
                <TabsTrigger value="strategy">Strategy</TabsTrigger>
                <TabsTrigger value="seo">SEO</TabsTrigger>
                <TabsTrigger value="automation">Automation</TabsTrigger>
              </TabsList>
              <TabsContent value="all">
                <p className="mt-4 text-sm text-slate-400">Editorial view for the latest thinking in AI-led growth.</p>
              </TabsContent>
              <TabsContent value="strategy">
                <p className="mt-4 text-sm text-slate-400">Deep dives into positioning, offer design, and growth systems.</p>
              </TabsContent>
              <TabsContent value="seo">
                <p className="mt-4 text-sm text-slate-400">Search visibility, technical SEO, and content architecture.</p>
              </TabsContent>
              <TabsContent value="automation">
                <p className="mt-4 text-sm text-slate-400">Lead nurture, workflows, and AI automation patterns.</p>
              </TabsContent>
            </Tabs>
          </div>
          <Heading eyebrow="Recent Posts" title="Recent articles" />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {blogPosts.map((post) => <BlogCard key={post.slug} post={post} />)}
          </div>
          <div className="mt-10 flex items-center justify-between">
            <Button variant="secondary">Previous</Button>
            <div className="text-sm text-slate-400">Page 1 of 1</div>
            <Button variant="secondary">Next</Button>
          </div>
          <div className="mt-10">
            <NewsletterForm />
          </div>
        </div>
      </Section>
    </>
  );
}
