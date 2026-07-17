import { MessageCircle } from "lucide-react";
import { site } from "@/constants/site";

export function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/977${site.phone}`}
      target="_blank"
      rel="noreferrer"
      className="fixed bottom-6 left-6 z-50 inline-flex h-12 items-center gap-2 rounded-full border border-cyan-400/20 bg-slate-950/80 px-4 text-sm text-cyan-200 backdrop-blur-xl"
    >
      <MessageCircle className="h-4 w-4" />
      WhatsApp
    </a>
  );
}
