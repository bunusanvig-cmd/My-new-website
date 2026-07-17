import type { BlogPost } from "@/types";

export const blogPosts: BlogPost[] = [
  {
    slug: "ai-marketing-playbook",
    title: "The AI Marketing Playbook for Modern Brands",
    category: "Strategy",
    excerpt: "A practical system for using AI to improve targeting, content, and conversion.",
    content: [
      "AI works best when it supports a clear growth strategy.",
      "Start with audience clarity, then use AI to speed up research and production.",
      "Finally, connect everything to analytics so decisions stay grounded in performance."
    ],
    readTime: "6 min read",
    featured: true,
    date: "2026-07-01"
  },
  {
    slug: "seo-in-the-age-of-ai",
    title: "SEO in the Age of AI",
    category: "SEO",
    excerpt: "How to build search visibility when content competition is higher than ever.",
    content: [
      "Search is still about solving user intent better than competitors.",
      "Use AI to accelerate research, but keep expert editing and structured content architecture.",
      "Authority comes from depth, consistency, and trust signals."
    ],
    readTime: "5 min read",
    date: "2026-06-18"
  },
  {
    slug: "automation-that-converts",
    title: "Automation That Actually Converts Leads",
    category: "Automation",
    excerpt: "A simple lead nurture framework that keeps prospects moving forward.",
    content: [
      "Good automation feels helpful, not robotic.",
      "Build flows around user intent, timing, and useful content.",
      "Track what gets opened, clicked, and booked."
    ],
    readTime: "4 min read",
    date: "2026-06-10"
  }
];
