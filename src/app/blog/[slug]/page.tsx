import { notFound } from "next/navigation";
import { blogPosts } from "@/data/blog";
import { MiniHero } from "@/components/hero-mini";
import { Section } from "@/components/ui/section";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) return notFound();

  return (
    <>
      <MiniHero title={post.title} description={post.excerpt} />
      <Section>
        <div className="mx-auto grid max-w-5xl gap-8 lg:grid-cols-[0.75fr,1fr]">
          <Card className="space-y-4 lg:sticky lg:top-24 h-fit">
            <div className="text-sm uppercase tracking-[0.28em] text-cyan-300">Reading Time</div>
            <div className="text-2xl font-semibold text-white">{post.readTime}</div>
            <div className="text-sm text-slate-300">Table of contents, share buttons, and author details can live here.</div>
          </Card>
          <Card className="space-y-5">
            {post.content.map((paragraph) => <p key={paragraph} className="text-slate-300 leading-7">{paragraph}</p>)}
            <div className="border-t border-white/10 pt-5">
              <div className="font-semibold text-white">Author</div>
              <p className="text-sm text-slate-400">Dharmendra Kumar Maurya</p>
            </div>
            <div className="flex gap-3">
              <Button href="/blog" variant="secondary">Back to Blog</Button>
              <Button href="/book-consultation">Book Consultation</Button>
            </div>
          </Card>
        </div>
      </Section>
    </>
  );
}
