"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";

export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setVisible(localStorage.getItem("digitaldk-cookie") !== "accepted");
  }, []);

  if (!visible) return null;

  return (
    <div className="fixed bottom-4 left-1/2 z-50 w-[min(92vw,720px)] -translate-x-1/2 rounded-3xl border border-white/10 bg-slate-950/90 p-4 backdrop-blur-xl">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-slate-300">We use cookies to improve performance and understand visitor behavior.</p>
        <Button
          onClick={() => {
            localStorage.setItem("digitaldk-cookie", "accepted");
            setVisible(false);
          }}
        >
          Accept
        </Button>
      </div>
    </div>
  );
}
