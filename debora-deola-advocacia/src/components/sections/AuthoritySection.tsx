"use client";

import { useEffect, useRef } from "react";
import { AUTHORITY_CONTENT } from "@/data/institutional";
import {
  ensureGsapRegistered,
  prefersReducedMotion,
} from "@/components/animations/GsapRegistry";

export function AuthoritySection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const gsap = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.from("[data-authority-reveal]", {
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
      ref={sectionRef}
      aria-labelledby="authority-heading"
      className="authority-section section-space"
    >
      <div className="page-container">
        <p className="eyebrow" data-authority-reveal>
          <span>{AUTHORITY_CONTENT.eyebrowLeft}</span>
          <span>{AUTHORITY_CONTENT.eyebrowRight}</span>
        </p>

        <div className="authority-layout">
          <div data-authority-reveal>
            <h2 id="authority-heading" className="section-title">
              {AUTHORITY_CONTENT.headline}
            </h2>
          </div>

          <div className="authority-copy" data-authority-reveal>
            <div
              className="authority-metric"
              aria-label="Mato Grosso e Atendimento Online"
            >
              <span>{AUTHORITY_CONTENT.metricHighlight} </span>
              {AUTHORITY_CONTENT.metricMain}
            </div>
            <p>{AUTHORITY_CONTENT.complement}</p>

            <div className="authority-pillars">
              {AUTHORITY_CONTENT.pillars.map((pillar) => (
                <span key={pillar} className="authority-pillar-tag">
                  {pillar}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
