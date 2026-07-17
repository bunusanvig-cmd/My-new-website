"use client";

import { motion } from "framer-motion";
import { ArrowRight, PlayCircle, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { AnimatedCounter } from "@/components/animated-counter";
import { site } from "@/constants/site";
import { HeroProcessDialog } from "@/components/hero-process-dialog";

const stats = [
  { label: "Projects", value: 120, suffix: "+" },
  { label: "Clients", value: 45, suffix: "+" },
  { label: "Growth", value: 300, suffix: "%" },
  { label: "Experience", value: 8, suffix: "y" }
];

export function Hero() {
  return (
    <section className="relative overflow-hidden px-4 pb-20 pt-12 sm:px-6 lg:px-8 lg:pb-28">
      <div className="mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1.2fr,0.8fr] lg:items-center">
        <div className="relative z-10">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/10 px-4 py-2 text-sm text-cyan-200">
            <Sparkles className="h-4 w-4" />
            Premium AI Growth Systems
          </div>
          <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl text-5xl font-semibold tracking-tight text-white sm:text-6xl lg:text-7xl">
            AI Marketing Expert & Consultant
          </motion.h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            Helping businesses grow faster with AI automation, digital marketing, and intelligent growth strategies.
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-400">
            {site.owner} crafts high-performance marketing systems that blend strategy, automation, SEO, and conversion-focused execution.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/book-consultation">Book Consultation</Button>
            <Button href="/services" variant="secondary">
              View Services <ArrowRight className="h-4 w-4" />
            </Button>
            <HeroProcessDialog />
          </div>
        </div>

        <div className="relative">
          <Card className="relative overflow-hidden p-8">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(0,245,255,0.18),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(108,99,255,0.22),transparent_34%)]" />
            <motion.div
              className="absolute inset-0"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
              style={{ background: "linear-gradient(135deg, rgba(0,245,255,0.05), rgba(108,99,255,0.05))" }}
            />
            <div className="relative space-y-6">
              <div className="relative aspect-[4/4.4] rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(15,23,42,0.96),rgba(2,6,23,0.98))] p-6">
                <div className="absolute inset-0 rounded-[2rem] border border-cyan-400/10 shadow-[inset_0_0_80px_rgba(0,245,255,0.08)]" />
                <div className="flex h-full flex-col justify-between">
                  <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-400">
                    <span>Digital DK</span>
                    <span>AI Systems</span>
                  </div>
                  <div className="relative space-y-4">
                    <div className="absolute left-1/2 top-6 h-56 w-56 -translate-x-1/2 rounded-full bg-cyan-400/15 blur-3xl" />
                    <motion.div
                      className="relative mx-auto h-48 w-48 rounded-full border border-cyan-400/20 bg-[radial-gradient(circle,rgba(0,245,255,0.28),rgba(108,99,255,0.1),transparent_72%)]"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    />
                    <div className="grid grid-cols-2 gap-3">
                      {stats.map((stat, index) => (
                        <motion.div
                          key={stat.label}
                          className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.1 * index }}
                        >
                          <div className="text-xs uppercase tracking-[0.2em] text-slate-400">{stat.label}</div>
                          <div className="mt-2"><AnimatedCounter value={stat.value} suffix={stat.suffix} /></div>
                        </motion.div>
                      ))}
                    </div>
                    <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 px-4 py-3">
                      <div>
                        <div className="text-xs uppercase tracking-[0.22em] text-slate-400">Now playing</div>
                        <div className="text-sm text-white">AI growth blueprint session</div>
                      </div>
                      <PlayCircle className="h-10 w-10 text-cyan-300" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </section>
  );
}
