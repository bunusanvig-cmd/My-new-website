"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/components/ui/use-toast";
import { Loader2, CalendarDays, TriangleAlert } from "lucide-react";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(7),
  businessName: z.string().min(2),
  website: z.string().optional(),
  preferredDate: z.string().min(1),
  preferredTime: z.string().min(1),
  goal: z.string().min(5),
  budget: z.string().min(1),
  message: z.string().min(10)
});

type Values = z.infer<typeof schema>;

export function ConsultationForm() {
  const { register, handleSubmit, formState: { isSubmitting }, reset } = useForm<Values>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: Values) => {
    try {
      const res = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values)
      });
      const data = (await res.json()) as { success?: boolean; message?: string };
      if (!res.ok || !data.success) {
        throw new Error(data.message ?? "Request failed");
      }
      toast({
        title: "Consultation request received",
        description: "We’ll review your details and get back shortly."
      });
      reset();
    } catch (error) {
      const message = error instanceof Error ? error.message : "Please try again in a moment.";
      toast({
        title: "Could not submit",
        description: message,
        action: <span className="inline-flex items-center gap-2 text-xs font-medium text-red-200"><TriangleAlert className="h-3.5 w-3.5" />Retry</span>
      });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="glass grid gap-4 rounded-[2rem] p-6">
      <div className="flex items-center gap-2 text-sm uppercase tracking-[0.28em] text-cyan-300">
        <CalendarDays className="h-4 w-4" />
        Consultation
      </div>
      <Input placeholder="Name" {...register("name")} />
      <Input placeholder="Email" type="email" {...register("email")} />
      <Input placeholder="Phone" {...register("phone")} />
      <Input placeholder="Business Name" {...register("businessName")} />
      <Input placeholder="Website" {...register("website")} />
      <div className="grid gap-4 md:grid-cols-2">
        <Input type="date" {...register("preferredDate")} />
        <Input type="time" {...register("preferredTime")} />
      </div>
      <Input placeholder="Business Goal" {...register("goal")} />
      <Input placeholder="Budget" {...register("budget")} />
      <Textarea placeholder="Message" {...register("message")} />
      <Button type="submit" disabled={isSubmitting}>
        {isSubmitting ? <Loader2 className="h-4 w-4 animate-spin" /> : null}
        {isSubmitting ? "Submitting..." : "Submit Request"}
      </Button>
    </form>
  );
}
