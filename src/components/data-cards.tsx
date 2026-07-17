"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { BlogPost, PortfolioProject, Service } from "@/types";

export function ServiceCard({ service }: { service: Service }) {
  return (
    <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 220, damping: 18 }}>
      <Link href={`/services/${service.slug}`}>
        <Card className="group h-full overflow-hidden transition hover:border-cyan-400/30">
          <Badge>{service.category}</Badge>
          <h3 className="mt-4 text-xl font-semibold text-white">{service.title}</h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">{service.summary}</p>
          <div className="mt-6 flex items-center gap-2 text-sm font-medium text-cyan-300">
            Learn more <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
          </div>
        </Card>
      </Link>
    </motion.div>
  );
}

export function ProjectCard({ project }: { project: PortfolioProject }) {
  return (
    <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 220, damping: 18 }}>
      <Card className="h-full">
        <Badge>{project.category}</Badge>
        <h3 className="mt-4 text-xl font-semibold text-white">{project.title}</h3>
        <p className="mt-3 text-sm leading-7 text-slate-300">{project.description}</p>
        <div className="mt-5 space-y-2 text-sm text-slate-200">
          {project.results.map((item) => <div key={item}>• {item}</div>)}
        </div>
      </Card>
    </motion.div>
  );
}

export function BlogCard({ post }: { post: BlogPost }) {
  return (
    <motion.div whileHover={{ y: -6 }} transition={{ type: "spring", stiffness: 220, damping: 18 }}>
      <Link href={`/blog/${post.slug}`}>
        <Card className="h-full">
          <Badge>{post.category}</Badge>
          <h3 className="mt-4 text-xl font-semibold text-white">{post.title}</h3>
          <p className="mt-3 text-sm leading-7 text-slate-300">{post.excerpt}</p>
          <div className="mt-6 text-xs uppercase tracking-[0.24em] text-slate-500">{post.readTime}</div>
        </Card>
      </Link>
    </motion.div>
  );
}

export function PricingCard({ title, price, items }: { title: string; price: string; items: string[] }) {
  return (
    <Card>
      <Badge>{title}</Badge>
      <div className="mt-4 text-3xl font-semibold text-white">{price}</div>
      <div className="mt-5 space-y-2 text-sm text-slate-300">
        {items.map((item) => <div key={item}>• {item}</div>)}
      </div>
    </Card>
  );
}
