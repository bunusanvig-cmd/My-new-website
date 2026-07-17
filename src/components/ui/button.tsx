"use client";

import { cn } from "@/lib/utils";
import Link from "next/link";
import type { ButtonHTMLAttributes, AnchorHTMLAttributes, PropsWithChildren } from "react";

type ButtonProps = PropsWithChildren<
  (
    | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>)
    | ({ href?: never } & ButtonHTMLAttributes<HTMLButtonElement>)
  ) & {
    variant?: "primary" | "secondary" | "ghost";
    className?: string;
  }
>;

export function Button(props: ButtonProps) {
  const { children, className, ...rest } = props as any;
  const base =
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium transition duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-400/60";
  const stylesMap = {
    primary:
      "bg-gradient-to-r from-cyan-400 to-indigo-500 text-slate-950 shadow-lg shadow-cyan-500/25 hover:scale-[1.02]",
    secondary:
      "glass text-white hover:bg-white/10 hover:border-white/20 hover:scale-[1.02]",
    ghost: "text-slate-200 hover:bg-white/6 hover:text-white"
  } as const;
  const variant = ((props as { variant?: keyof typeof stylesMap }).variant ?? "primary") as keyof typeof stylesMap;
  const styles = stylesMap[variant];

  if ("href" in props && props.href) {
    return (
      <Link href={props.href} className={cn(base, styles, className)} {...(rest as any)}>
        {children}
      </Link>
    );
  }

  return (
    <button className={cn(base, styles, className)} {...(rest as any)}>
      {children}
    </button>
  );
}
