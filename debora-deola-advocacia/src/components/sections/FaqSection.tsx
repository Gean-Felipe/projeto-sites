"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, Plus } from "lucide-react";
import { buildWhatsAppUrl, FAQ_ITEMS } from "@/data/institutional";
import {
  ensureGsapRegistered,
  prefersReducedMotion,
} from "@/components/animations/GsapRegistry";

export function FaqSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const gsap = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.from("[data-faq-reveal]", {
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
      id="duvidas"
      ref={sectionRef}
      aria-labelledby="faq-heading"
      className="faq-section section-space"
    >
      <div className="page-container">
        <p className="eyebrow" data-faq-reveal>
          <span>07 / DÚVIDAS FREQUENTES</span>
          <span>ESCLARECIMENTOS JURÍDICOS ESSENCIAIS</span>
        </p>

        <div className="section-heading-row" data-faq-reveal>
          <h2 id="faq-heading" className="section-title">
            PERGUNTAS FREQUENTES.
          </h2>
          <a
            href={buildWhatsAppUrl(
              "Olá, Dra. Debora! Tenho uma dúvida jurídica e gostaria de uma orientação."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link"
          >
            <span>Tirar dúvida pelo WhatsApp</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>

        <div>
          {FAQ_ITEMS.map((item, index) => (
            <details
              key={item.question}
              className="practice-details"
              open={index === 0}
              data-faq-reveal
            >
              <summary>
                <span>{item.question}</span>
                <Plus size={19} aria-hidden="true" />
              </summary>
              <p>{item.answer}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
