import { cn } from "@/lib/utils";
import type { HTMLAttributes, PropsWithChildren } from "react";

export function Section({ className, ...props }: PropsWithChildren<HTMLAttributes<HTMLElement>>) {
  return <section className={cn("relative px-4 py-20 sm:px-6 lg:px-8", className)} {...props} />;
}
