"use client";

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const steps = [
  { title: "Discover", description: "Audit the offer, audience, and funnel gaps." },
  { title: "Design", description: "Shape messaging, channels, and automation." },
  { title: "Deploy", description: "Launch premium assets and tracking." },
  { title: "Optimize", description: "Refine weekly from real performance." }
];

export function HeroProcessDialog() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button variant="secondary">How We Work</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Our premium growth process</DialogTitle>
          <DialogDescription>
            A simple, high-trust workflow built for clarity, speed, and measurable outcomes.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 sm:grid-cols-2">
          {steps.map((step) => (
            <Card key={step.title} className="space-y-2">
              <h3 className="text-lg font-semibold text-white">{step.title}</h3>
              <p className="text-sm leading-6 text-slate-300">{step.description}</p>
            </Card>
          ))}
        </div>
      </DialogContent>
    </Dialog>
  );
}
