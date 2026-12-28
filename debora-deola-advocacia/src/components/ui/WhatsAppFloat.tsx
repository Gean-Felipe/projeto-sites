"use client";

import { useEffect, useRef } from "react";
import { MessageCircle } from "lucide-react";
import { SITE_CONFIG } from "@/data/institutional";
import {
  ensureGsapRegistered,
  prefersReducedMotion,
} from "@/components/animations/GsapRegistry";

export function WhatsAppFloat() {
  const linkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !linkRef.current) return;
    const gsap = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.from(linkRef.current, {
        y: 12,
        opacity: 0,
        duration: 0.7,
        delay: 1.0,
        ease: "power2.out",
        clearProps: "transform,opacity",
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <a
      ref={linkRef}
      href={SITE_CONFIG.whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Conversar com a Dra. Debora Deola pelo WhatsApp ${SITE_CONFIG.phoneDisplay}`}
      className="group fixed bottom-5 right-5 z-40 inline-flex min-h-11 min-w-11 items-center gap-2.5 rounded-full border border-gold/50 bg-navy-deep px-4 py-3 text-off-white shadow-md transition-colors duration-300 hover:border-gold hover:bg-navy-inst focus-visible:outline-2 focus-visible:outline-gold sm:bottom-7 sm:right-7 sm:px-5 sm:py-3"
    >
      <MessageCircle
        className="h-4 w-4 text-gold transition-transform duration-300 group-hover:scale-105"
        strokeWidth={2}
        aria-hidden="true"
      />
      <span className="hidden text-sm font-medium tracking-wide sm:inline">
        Falar no WhatsApp
      </span>
    </a>
  );
}
