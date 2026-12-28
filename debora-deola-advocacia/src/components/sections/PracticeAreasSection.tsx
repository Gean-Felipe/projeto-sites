"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { buildWhatsAppUrl, PRACTICE_AREAS } from "@/data/institutional";
import {
  ensureGsapRegistered,
  prefersReducedMotion,
} from "@/components/animations/GsapRegistry";

export function PracticeAreasSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const gsap = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.from("[data-practice-reveal]", {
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
      id="atuacao"
      ref={sectionRef}
      aria-labelledby="practice-heading"
      className="practice-section section-space"
    >
      <div className="page-container">
        <p className="eyebrow" data-practice-reveal>
          <span>03 / ÁREAS DE ATUAÇÃO</span>
          <span>FAMÍLIA · SUCESSÕES · DIREITO CIVIL</span>
        </p>

        <div className="section-heading-row" data-practice-reveal>
          <h2 id="practice-heading" className="section-title">
            COMO POSSO ORIENTAR VOCÊ?
          </h2>
          <p>
            Cada família e cada situação patrimonial têm sua própria realidade.
            Entender seus direitos com clareza é o primeiro passo para decidir
            com segurança.
          </p>
        </div>

        <div>
          {PRACTICE_AREAS.map((area) => (
            <div
              className="practice-row"
              data-practice-reveal
              key={area.number}
            >
              <span className="practice-number">{area.number}</span>
              <div>
                <span className="practice-focus-tag">{area.focus}</span>
                <h3>{area.title}</h3>
                <p>{area.description}</p>
              </div>
              <a
                href={buildWhatsAppUrl(area.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Consultar pelo WhatsApp sobre ${area.title}`}
                className="inline-flex h-11 w-11 items-center justify-center border border-cream-border text-navy-deep transition-colors hover:border-navy-deep hover:bg-navy-deep hover:text-off-white"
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
