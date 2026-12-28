"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import { PROCESS_STEPS, SITE_CONFIG } from "@/data/institutional";
import {
  ensureGsapRegistered,
  prefersReducedMotion,
} from "@/components/animations/GsapRegistry";

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const gsap = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.from("[data-process-reveal]", {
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
    <section
      id="como-funciona"
      ref={sectionRef}
      aria-labelledby="how-it-works-heading"
      className="principles-section section-space"
    >
      <div className="page-container">
        <p className="eyebrow" data-process-reveal>
          <span>04 / COMO FUNCIONA</span>
          <span>ATENDIMENTO ONLINE E EM MATO GROSSO</span>
        </p>

        <h2
          id="how-it-works-heading"
          className="section-title"
          data-process-reveal
        >
          DA PRIMEIRA MENSAGEM <span>À ORIENTAÇÃO SEGURA.</span>
        </h2>

        <div className="principles-grid">
          {PROCESS_STEPS.map((item) => (
            <div className="principle" key={item.step} data-process-reveal>
              <span>{item.step} /</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          ))}
        </div>

        <a
          href={SITE_CONFIG.whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="principles-bottom transition-colors hover:text-gold"
          data-process-reveal
        >
          <span>
            INICIAR ATENDIMENTO PELO WHATSAPP {SITE_CONFIG.phoneDisplay}
          </span>
          <ArrowUpRight size={22} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
