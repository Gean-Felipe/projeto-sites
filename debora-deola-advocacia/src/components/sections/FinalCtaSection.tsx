"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, Instagram, MapPin, MessageCircle } from "lucide-react";
import { FINAL_CTA_CONTENT, SITE_CONFIG } from "@/data/institutional";
import {
  ensureGsapRegistered,
  prefersReducedMotion,
} from "@/components/animations/GsapRegistry";

export function FinalCtaSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const gsap = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.from("[data-cta-reveal]", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 86%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <>
      <section className="approach-section">
        <div className="page-container approach-inner" data-cta-reveal>
          <span className="eyebrow">{FINAL_CTA_CONTENT.eyebrow}</span>
          <p>“{FINAL_CTA_CONTENT.quote}”</p>
          <span className="eyebrow">{FINAL_CTA_CONTENT.signature}</span>
        </div>
      </section>

      <section
        id="contato"
        ref={sectionRef}
        aria-labelledby="final-cta-heading"
        className="contact-section section-space"
      >
        <div className="page-container contact-layout">
          <div data-cta-reveal>
            <p className="eyebrow">
              <span>{FINAL_CTA_CONTENT.contactEyebrow}</span>
              <span>{FINAL_CTA_CONTENT.contactSubEyebrow}</span>
            </p>
            <h2 id="final-cta-heading" className="section-title">
              {FINAL_CTA_CONTENT.contactHeadline}
            </h2>
            <p className="section-copy">{FINAL_CTA_CONTENT.text}</p>
          </div>

          <div data-cta-reveal>
            <a
              className="social-contact"
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <MessageCircle
                size={19}
                className="text-gold"
                aria-hidden="true"
              />
              <span>WhatsApp · {SITE_CONFIG.phoneDisplay}</span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </a>

            <a
              className="social-contact"
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram size={19} className="text-gold" aria-hidden="true" />
              <span>Instagram · {SITE_CONFIG.instagramHandle}</span>
              <ArrowUpRight size={20} aria-hidden="true" />
            </a>

            <div className="flex items-center gap-3.5 border-b border-off-white/20 py-4 text-[14px] text-off-white/80">
              <MapPin size={19} className="text-gold" aria-hidden="true" />
              <span>{SITE_CONFIG.location}</span>
            </div>

            <div className="mt-8">
              <a
                href={SITE_CONFIG.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-button inline-flex bg-gold text-navy-deep hover:bg-gold-light"
              >
                <span>{FINAL_CTA_CONTENT.buttonLabel}</span>
                <ArrowUpRight size={17} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
