import type { PortfolioProject } from "@/types";

export const projects: PortfolioProject[] = [
  {
    title: "AI Demand Engine for a SaaS Brand",
    category: "Lead Generation",
    description: "Built a multi-channel system that lifted qualified inbound leads through AI-assisted messaging and landing page optimization.",
    results: ["+68% leads", "+31% conversion rate", "-22% CAC"],
    technology: ["Next.js", "HubSpot", "GA4", "AI copy workflows"],
    testimonial: "The new system made our pipeline more predictable in just a few weeks."
  },
  {
    title: "Local Growth System for a Service Business",
    category: "SEO + Automation",
    description: "Combined local SEO, review capture, and follow-up automation to raise visibility and bookings.",
    results: ["Top 3 local rankings", "+54% calls", "+43% bookings"],
    technology: ["SEO", "Forms", "Automation", "Analytics"],
    testimonial: "We started getting the right customers instead of random inquiries."
  },
  {
    title: "Content Framework for a Personal Brand",
    category: "Content Marketing",
    description: "Created a repeatable content system for social, email, and blog distribution.",
    results: ["3x output", "+2.4x reach", "Higher engagement"],
    technology: ["Editorial AI", "Notion", "Framer", "Newsletter flows"],
    testimonial: "The content cadence finally feels premium and sustainable."
  }
];
