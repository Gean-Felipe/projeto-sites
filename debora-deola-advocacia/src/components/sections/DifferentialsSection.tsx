"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  buildWhatsAppUrl,
  DIFFERENTIALS_CONTENT,
} from "@/data/institutional";
import {
  ensureGsapRegistered,
  prefersReducedMotion,
} from "@/components/animations/GsapRegistry";

export function DifferentialsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const gsap = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.from("[data-diff-reveal]", {
        y: 22,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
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
    <section
      ref={sectionRef}
      aria-labelledby="differentials-heading"
      className="differentials-section section-space"
    >
      <div className="page-container">
        <p className="eyebrow" data-diff-reveal>
          <span>{DIFFERENTIALS_CONTENT.eyebrowLeft}</span>
          <span>{DIFFERENTIALS_CONTENT.eyebrowRight}</span>
        </p>

        <div className="section-heading-row" data-diff-reveal>
          <h2 id="differentials-heading" className="section-title">
            {DIFFERENTIALS_CONTENT.headline}
          </h2>
          <p>{DIFFERENTIALS_CONTENT.intro}</p>
        </div>

        <div>
          {DIFFERENTIALS_CONTENT.items.map((item) => (
            <div className="practice-row" data-diff-reveal key={item.number}>
              <span className="practice-number">{item.number}</span>
              <div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
              <a
                href={buildWhatsAppUrl(
                  `Olá, Dra. Debora! Gostaria de agendar uma orientação jurídica (${item.title}).`
                )}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Conversar sobre ${item.title}`}
                className="inline-flex h-11 w-11 items-center justify-center text-navy-deep transition-colors hover:text-gold-ink"
              >
                <ArrowUpRight size={20} aria-hidden="true" />
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
