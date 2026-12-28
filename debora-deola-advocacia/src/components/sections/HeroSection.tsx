"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { HERO_CONTENT, SITE_CONFIG } from "@/data/institutional";
import {
  ensureGsapRegistered,
  prefersReducedMotion,
} from "@/components/animations/GsapRegistry";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const gsap = ensureGsapRegistered();
    const ctx = gsap.context(() => {
      gsap.from(".hero-line", {
        y: 26,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: "power3.out",
        clearProps: "transform,opacity",
      });
      gsap.from(".hero-photo", {
        clipPath: "inset(0 0 100% 0)",
        duration: 0.95,
        delay: 0.12,
        ease: "power3.out",
        clearProps: "clipPath",
      });
      gsap.from(".hero-photo img", {
        scale: 1.05,
        duration: 1.25,
        delay: 0.12,
        ease: "power3.out",
        clearProps: "transform",
      });
      gsap.to(".hero-photo img", {
        yPercent: 4,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.from(".hero-bottom", {
        y: 12,
        opacity: 0,
        duration: 0.6,
        delay: 0.32,
        clearProps: "transform,opacity",
      });
      gsap.to(".scroll-indicator svg", {
        y: 5,
        duration: 1.4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="inicio" ref={sectionRef} className="hero-section">
      <div className="page-container">
        <div className="hero-top">
          <span>{HERO_CONTENT.topBarLeft}</span>
          <span>{HERO_CONTENT.topBarRight}</span>
        </div>

        <div className="hero-composition">
          <div className="hero-heading">
            <h1 aria-label={HERO_CONTENT.headline}>
              <span className="hero-line">ORIENTAÇÃO</span>
              <span className="hero-line">JURÍDICA</span>
              <span className="hero-line hero-outline">CLARA E</span>
              <span className="hero-line">HUMANIZADA.</span>
            </h1>
            <span className="hero-side-note">
              {HERO_CONTENT.highlightValue}
            </span>
          </div>

          <div className="hero-photo">
            <Image
              src="/images/debora-deola.jpg"
              alt="Dra. Debora Deola — Advogada em Mato Grosso e atendimento online"
              fill
              priority
              quality={92}
              sizes="(max-width: 767px) 92vw, 45vw"
            />
            <div className="photo-identification">
              <span>{HERO_CONTENT.photoCaptionName}</span>
              <span>
                {HERO_CONTENT.photoCaptionRole}{" "}
                <ArrowUpRight size={15} aria-hidden="true" />
              </span>
            </div>
          </div>

          <span className="hero-photo-index">{HERO_CONTENT.photoIndex}</span>
        </div>

        <div className="hero-bottom">
          <p>{HERO_CONTENT.subheadline}</p>

          <div className="hero-actions">
            <a
              href={SITE_CONFIG.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-button editorial-button-solid"
            >
              <span>{HERO_CONTENT.primaryCta}</span>
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>

            <Link href="/#atuacao" className="text-link">
              <span>{HERO_CONTENT.secondaryCta}</span>
              <ArrowDown size={16} aria-hidden="true" />
            </Link>
          </div>

          <Link
            href="/#sobre"
            className="scroll-indicator"
            aria-label="Conhecer a atuação de Debora Deola"
          >
            <ArrowDown size={20} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
