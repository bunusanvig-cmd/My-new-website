"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/use-toast";
import { Loader2, Sparkles, TriangleAlert } from "lucide-react";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  subject: z.string().min(3),
  message: z.string().min(10)
});

type FormValues = z.infer<typeof schema>;

export function ContactForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: FormValues) => {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values)
      });

      const data = (await res.json()) as { success?: boolean; message?: string };

      if (!res.ok || !data.success) {
        throw new Error(data.message ?? "Something went wrong.");
      }

      toast({
        title: "Message sent",
        description: "Thanks for reaching out. We'll reply soon."
      });
      reset();
    } catch (error) {
      const message = error instanceof Error ? error.message : "Please try again in a moment.";
      toast({
        title: "Send failed",
        description: message,
        action: <span className="inline-flex items-center gap-2 text-xs font-medium text-red-200"><TriangleAlert className="h-3.5 w-3.5" />Retry</span>
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="glass grid gap-4 rounded-[2rem] p-6">
      <div className="flex items-center gap-2 text-sm uppercase tracking-[0.28em] text-cyan-300">
        <Sparkles className="h-4 w-4" />
        Contact
      </div>
      <Input placeholder="Name" {...register("name")} />
      {errors.name ? <p className="text-sm text-red-300">Please enter your name.</p> : null}
      <Input placeholder="Email" type="email" {...register("email")} />
      {errors.email ? <p className="text-sm text-red-300">Please enter a valid email.</p> : null}
      <Input placeholder="Phone" {...register("phone")} />
      <Input placeholder="Subject" {...register("subject")} />
      <Textarea placeholder="Message" {...register("message")} />
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {isSubmitting ? "Sending..." : "Send Message"}
      </Button>
    </form>
  );
}
