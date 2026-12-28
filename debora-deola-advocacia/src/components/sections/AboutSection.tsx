"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  ABOUT_CONTENT,
  buildWhatsAppUrl,
  SITE_CONFIG,
} from "@/data/institutional";
import {
  ensureGsapRegistered,
  prefersReducedMotion,
} from "@/components/animations/GsapRegistry";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const gsap = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.from("[data-about-reveal]", {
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
      gsap.from(".small-rule", {
        scaleX: 0,
        transformOrigin: "left center",
        duration: 0.8,
        delay: 0.15,
        ease: "power2.out",
        clearProps: "transform",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 84%",
          once: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="sobre"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="about-section section-space"
    >
      <div className="page-container">
        <p className="eyebrow" data-about-reveal>
          <span>{ABOUT_CONTENT.eyebrowLeft}</span>
          <span>{ABOUT_CONTENT.eyebrowRight}</span>
        </p>

        <div className="about-layout">
          <h2 id="about-heading" className="section-title" data-about-reveal>
            {ABOUT_CONTENT.headlineMain}{" "}
            <span className="muted-heading">{ABOUT_CONTENT.headlineMuted}</span>
          </h2>

          <div className="about-copy" data-about-reveal>
            <span className="small-rule" />
            <h3>{SITE_CONFIG.name}</h3>
            <span className="eyebrow">{SITE_CONFIG.location}</span>

            {ABOUT_CONTENT.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}

            <a
              href={buildWhatsAppUrl(ABOUT_CONTENT.ctaMessage)}
              target="_blank"
              rel="noopener noreferrer"
              className="text-link"
            >
              <span>{ABOUT_CONTENT.ctaLabel}</span>
              <ArrowUpRight size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
