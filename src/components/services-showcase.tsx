"use client";

import { useMemo, useState } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import type { Service } from "@/types";

const categories = ["All", "Strategy", "Search", "Paid Media", "Content", "Automation", "AI", "Sales", "Retention", "Brand", "Analytics"];

export function ServicesShowcase({ services }: { services: Service[] }) {
  const [tab, setTab] = useState("All");
  const filtered = useMemo(
    () => (tab === "All" ? services : services.filter((service) => service.category === tab)),
    [services, tab]
  );

  return (
    <div className="space-y-8">
      <div className="overflow-x-auto scrollbar-hide pb-2">
        <Tabs value={tab} onValueChange={setTab} className="w-full">
          <TabsList className="w-max">
            {categories.map((category) => (
              <TabsTrigger key={category} value={category}>
                {category}
              </TabsTrigger>
            ))}
          </TabsList>
          <TabsContent value={tab}>
            <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {filtered.map((service, index) => (
                <Card key={service.slug} className="group relative overflow-hidden border-white/10 bg-gradient-to-b from-white/6 to-white/3 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/25 hover:shadow-[0_0_40px_rgba(0,245,255,0.08)]">
                  <div className="absolute inset-0 bg-gradient-to-br from-cyan-400/0 via-transparent to-indigo-500/0 opacity-0 transition group-hover:opacity-100" />
                  <div className="relative space-y-4">
                    <div className="flex items-center justify-between">
                      <Badge>{service.category}</Badge>
                      <span className="text-xs text-slate-500">0{index + 1}</span>
                    </div>
                    <h3 className="text-xl font-semibold text-white">{service.title}</h3>
                    <p className="text-sm leading-7 text-slate-300">{service.summary}</p>
                    <div className="flex flex-wrap gap-2">
                      {service.benefits.slice(0, 3).map((item) => (
                        <span key={item} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-300">
                          {item}
                        </span>
                      ))}
                    </div>
                    <Link href={`/services/${service.slug}`} className="inline-flex items-center gap-2 text-sm font-medium text-cyan-300">
                      Explore <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>

      <Card className="flex flex-col items-start justify-between gap-6 overflow-hidden md:flex-row md:items-center">
        <div>
          <div className="flex items-center gap-2 text-sm uppercase tracking-[0.28em] text-cyan-300">
            <Sparkles className="h-4 w-4" />
            Premium service stack
          </div>
          <p className="mt-3 max-w-2xl text-slate-300">
            Everything is structured to look and feel like a high-end AI growth studio, not a template portfolio.
          </p>
        </div>
        <Button href="/book-consultation">Book Consultation</Button>
      </Card>
    </div>
  );
}
