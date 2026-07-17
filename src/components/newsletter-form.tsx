"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "@/components/ui/use-toast";

export function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const res = await fetch("/api/newsletter", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email })
    });
    if (res.ok) {
      setMessage("Subscribed successfully.");
      setEmail("");
      toast({ title: "Subscribed", description: "You’re on the newsletter list." });
    } else {
      setMessage("Please try again.");
      toast({ title: "Subscription failed", description: "Please try again later." });
    }
  };

  return (
    <form onSubmit={onSubmit} className="glass rounded-3xl p-6">
      <div className="text-sm uppercase tracking-[0.28em] text-cyan-300">Newsletter</div>
      <p className="mt-3 text-sm text-slate-300">Get practical AI marketing insights and growth ideas.</p>
      <div className="mt-4 flex flex-col gap-3 sm:flex-row">
        <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" type="email" />
        <Button type="submit">Join</Button>
      </div>
      {message ? <p className="mt-3 text-sm text-slate-400">{message}</p> : null}
    </form>
  );
}
