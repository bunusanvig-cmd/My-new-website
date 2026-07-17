import type { Service } from "@/types";

export const services: Service[] = [
  {
    slug: "ai-marketing-strategy",
    title: "AI Marketing Strategy",
    category: "Strategy",
    summary: "Growth systems powered by AI insights and conversion-first planning.",
    description:
      "We design AI-assisted marketing roadmaps that combine audience intelligence, channel prioritization, and measurable growth loops.",
    icon: "Sparkles",
    benefits: ["Faster decisions", "Higher ROI", "Better positioning", "Smarter campaign planning"],
    process: ["Audit", "Opportunity mapping", "Strategy design", "Execution roadmap"],
    tools: ["ChatGPT", "Claude", "Analytics", "Notion"],
    pricing: "Starting at $499",
    faq: [
      { question: "Is this suitable for small businesses?", answer: "Yes, we tailor strategy for startups and growth-stage brands." },
      { question: "Do you also help with execution?", answer: "Absolutely. Strategy can be paired with implementation support." }
    ]
  },
  {
    slug: "seo-optimization",
    title: "SEO Optimization",
    category: "Search",
    summary: "Technical and content SEO built for visibility and authority.",
    description:
      "We improve site structure, search intent coverage, metadata, and topical authority to help your brand rank with confidence.",
    icon: "Search",
    benefits: ["Better rankings", "Qualified traffic", "Technical health", "Content clarity"],
    process: ["Site audit", "Keyword mapping", "On-page fixes", "Content optimization"],
    tools: ["Search Console", "Ahrefs", "Screaming Frog", "GA4"],
    pricing: "Starting at $399",
    faq: [
      { question: "How long until SEO results appear?", answer: "Usually 8 to 16 weeks for meaningful movement, depending on competition." },
      { question: "Do you handle local SEO?", answer: "Yes, including location pages and map visibility improvements." }
    ]
  },
  {
    slug: "performance-marketing",
    title: "Performance Marketing",
    category: "Paid Media",
    summary: "High-efficiency ad systems for predictable acquisition.",
    description:
      "We build paid campaigns focused on click quality, conversion rate, landing page alignment, and budget discipline.",
    icon: "TrendingUp",
    benefits: ["Clear ROI", "Lower CAC", "Better targeting", "Faster feedback loops"],
    process: ["Offer audit", "Audience setup", "Creative testing", "Optimization"],
    tools: ["Meta Ads", "Google Ads", "GA4", "Looker Studio"],
    pricing: "Starting at $699",
    faq: [
      { question: "Which platforms do you manage?", answer: "Meta, Google, and selected remarketing channels." },
      { question: "Can you improve existing campaigns?", answer: "Yes, we often start by restructuring underperforming accounts." }
    ]
  },
  {
    slug: "social-media-marketing",
    title: "Social Media Marketing",
    category: "Content",
    summary: "Premium content direction and social growth systems.",
    description:
      "We create content strategies, posting rhythms, and visual direction that make your brand feel consistent and memorable.",
    icon: "MessagesSquare",
    benefits: ["Stronger brand", "Better engagement", "Consistent publishing", "Content clarity"],
    process: ["Brand review", "Content pillars", "Creative planning", "Publishing cadence"],
    tools: ["Instagram", "LinkedIn", "Canva", "Notion"],
    pricing: "Starting at $449",
    faq: [
      { question: "Do you create the content too?", answer: "Yes, planning and copy direction can be bundled with execution." },
      { question: "Is this for B2B or B2C?", answer: "Both. We tailor the voice and format to the audience." }
    ]
  },
  {
    slug: "marketing-automation",
    title: "Marketing Automation",
    category: "Automation",
    summary: "Automations that reduce manual work and accelerate lead nurturing.",
    description: "We create smart workflows for lead capture, follow-up, scoring, and retention.",
    icon: "Workflow",
    benefits: ["Less manual work", "Higher conversion", "Better lifecycle value", "Consistent follow-up"],
    process: ["Map journey", "Build workflows", "Connect tools", "Test and refine"],
    tools: ["Zapier", "Make", "HubSpot", "Mailchimp"],
    pricing: "Starting at $599",
    faq: [
      { question: "Can this integrate with my current stack?", answer: "Yes, we connect to common CRMs, email tools, and forms." },
      { question: "Will I need coding?", answer: "Not usually. We handle the technical setup." }
    ]
  },
  {
    slug: "ai-chatbots",
    title: "AI Chatbots",
    category: "AI",
    summary: "Conversation systems that answer quickly and qualify leads 24/7.",
    description:
      "We design AI assistants for websites and landing pages to answer questions, route leads, and improve response speed.",
    icon: "Bot",
    benefits: ["Instant replies", "Lead qualification", "Lower support load", "Higher engagement"],
    process: ["Use-case mapping", "Prompt design", "Knowledge setup", "Testing"],
    tools: ["OpenAI", "Custom prompts", "Site embeds", "FAQ knowledge base"],
    pricing: "Starting at $549",
    faq: [
      { question: "Can the chatbot be trained on my business?", answer: "Yes, we scope it around your offers, FAQs, and lead flow." },
      { question: "Can it hand off to a human?", answer: "Yes, routing to email or chat can be configured." }
    ]
  },
  {
    slug: "lead-generation",
    title: "Lead Generation",
    category: "Sales",
    summary: "Demand capture systems that bring in the right prospects.",
    description:
      "We build funnel-friendly systems to attract qualified leads through landing pages, offers, and nurturing flows.",
    icon: "Target",
    benefits: ["Better lead quality", "Higher volume", "Clear funnel", "More booked calls"],
    process: ["Offer refinement", "Funnel design", "Lead capture", "Follow-up"],
    tools: ["Forms", "CRM", "Analytics", "Email"],
    pricing: "Starting at $649",
    faq: [
      { question: "Do you help with the funnel too?", answer: "Yes, landing pages and follow-up can be included." },
      { question: "Can this work for B2B services?", answer: "Absolutely, especially when paired with a strong offer." }
    ]
  },
  {
    slug: "sales-funnel-design",
    title: "Sales Funnel Design",
    category: "Sales",
    summary: "Beautiful funnels that move people from interest to action.",
    description:
      "We structure the journey from first click to conversion with messaging, pages, and automation that feel seamless.",
    icon: "Gauge",
    benefits: ["Higher conversion", "Clearer path", "Less drop-off", "Better messaging"],
    process: ["Journey map", "Offer sequence", "Page design", "Optimization"],
    tools: ["Figma", "Next.js", "Forms", "CRM"],
    pricing: "Starting at $799",
    faq: [
      { question: "Do you build the pages?", answer: "Yes, this can include copy and implementation guidance." },
      { question: "Is this good for launches?", answer: "Yes, it works especially well for launches and campaigns." }
    ]
  },
  {
    slug: "content-marketing",
    title: "Content Marketing",
    category: "Content",
    summary: "Authority-building content that supports SEO and trust.",
    description:
      "We plan high-value content around the topics your buyers care about, then shape it for search and social distribution.",
    icon: "PenTool",
    benefits: ["More authority", "Better SEO", "More touchpoints", "Stronger trust"],
    process: ["Research", "Editorial plan", "Draft and edit", "Publish and distribute"],
    tools: ["Notion", "Google Docs", "SEO tools", "AI drafts"],
    pricing: "Starting at $349",
    faq: [
      { question: "Do you publish articles too?", answer: "We can help with the strategy, copy, and publishing setup." },
      { question: "Can content support lead generation?", answer: "Yes, when aligned with offers and funnel intent." }
    ]
  },
  {
    slug: "email-marketing",
    title: "Email Marketing",
    category: "Retention",
    summary: "Lifecycle campaigns that nurture trust and drive revenue.",
    description:
      "We build email systems for welcome flows, promotions, lead nurturing, and re-engagement.",
    icon: "Mail",
    benefits: ["Higher retention", "Direct reach", "Better nurture", "Repeat sales"],
    process: ["List strategy", "Sequence design", "Copywriting", "Optimization"],
    tools: ["Resend", "Mailchimp", "HubSpot", "Analytics"],
    pricing: "Starting at $449",
    faq: [
      { question: "Can you write the sequences?", answer: "Yes, from welcome flows to sales campaigns." },
      { question: "Can this be automated?", answer: "Definitely. Automation is part of the system." }
    ]
  },
  {
    slug: "brand-strategy",
    title: "Brand Strategy",
    category: "Brand",
    summary: "Positioning and messaging that help you feel premium.",
    description:
      "We refine your market position, voice, and offer story so every touchpoint feels cohesive and credible.",
    icon: "Diamond",
    benefits: ["Sharper positioning", "More trust", "Clearer message", "Premium feel"],
    process: ["Brand audit", "Positioning", "Voice system", "Guidelines"],
    tools: ["Research", "Messaging maps", "Design systems", "AI review"],
    pricing: "Starting at $699",
    faq: [
      { question: "Is this only for new brands?", answer: "No, mature brands often need this just as much." },
      { question: "Can you refresh existing branding?", answer: "Yes, without losing the equity you already have." }
    ]
  },
  {
    slug: "analytics-growth",
    title: "Analytics & Growth",
    category: "Analytics",
    summary: "Measurement systems that make performance obvious.",
    description:
      "We create dashboards and tracking setups that reveal what is working, what is leaking, and where to scale next.",
    icon: "BarChart3",
    benefits: ["Better decisions", "Clear tracking", "Faster iteration", "True visibility"],
    process: ["Tracking audit", "Goal setup", "Dashboard design", "Review cadence"],
    tools: ["GA4", "Looker Studio", "Search Console", "Tag Manager"],
    pricing: "Starting at $399",
    faq: [
      { question: "Can you fix broken tracking?", answer: "Yes, we often start with measurement cleanup." },
      { question: "Do you build dashboards?", answer: "Yes, lightweight and useful dashboards are included." }
    ]
  }
];

export const serviceHighlights = [
  "AI Marketing Strategy",
  "SEO Optimization",
  "Performance Marketing",
  "Social Media Marketing",
  "Marketing Automation",
  "AI Chatbots",
  "Lead Generation",
  "Sales Funnel Design",
  "Content Marketing",
  "Email Marketing",
  "Brand Strategy",
  "Analytics & Growth"
];
