import { site } from "@/constants/site";
import Link from "next/link";
import { ArrowUpRight, Mail, Phone, Linkedin, Instagram, Twitter } from "lucide-react";

const footerLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" }
];

export function Footer() {
  return (
    <footer className="border-t border-white/8 bg-slate-950/90">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.5fr,1fr,1fr] lg:px-8">
        <div className="space-y-5">
          <div className="text-2xl font-semibold text-white">{site.name}</div>
          <p className="max-w-md text-slate-300">{site.description}</p>
          <div className="space-y-3 text-sm text-slate-300">
            <div className="flex items-center gap-2"><Mail className="h-4 w-4 text-cyan-300" />{site.email}</div>
            <div className="flex items-center gap-2"><Phone className="h-4 w-4 text-cyan-300" />{site.phone}</div>
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-cyan-300">Navigation</h3>
          <div className="space-y-3">
            {footerLinks.map((item) => (
              <Link key={item.href} href={item.href} className="flex items-center gap-2 text-slate-300 transition hover:text-white">
                <ArrowUpRight className="h-4 w-4" />
                {item.label}
              </Link>
            ))}
          </div>
        </div>
        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-[0.28em] text-cyan-300">Quick Links</h3>
          <div className="space-y-3 text-slate-300">
            <Link href="/privacy-policy" className="block hover:text-white">Privacy Policy</Link>
            <Link href="/terms" className="block hover:text-white">Terms & Conditions</Link>
            <Link href="/book-consultation" className="block hover:text-white">Book Consultation</Link>
            <div className="pt-4">
              <div className="mb-3 text-sm text-slate-400">Social</div>
              <div className="flex items-center gap-3">
                <a href="#" aria-label="LinkedIn" className="rounded-full border border-white/10 p-2 text-slate-300 hover:text-white"><Linkedin className="h-4 w-4" /></a>
                <a href="#" aria-label="Instagram" className="rounded-full border border-white/10 p-2 text-slate-300 hover:text-white"><Instagram className="h-4 w-4" /></a>
                <a href="#" aria-label="Twitter" className="rounded-full border border-white/10 p-2 text-slate-300 hover:text-white"><Twitter className="h-4 w-4" /></a>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="border-t border-white/8 py-5 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} {site.name}. All rights reserved.
      </div>
    </footer>
  );
}
