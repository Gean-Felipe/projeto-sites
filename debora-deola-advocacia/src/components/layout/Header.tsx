"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Instagram, Menu, X } from "lucide-react";
import { NAV_ITEMS, SITE_CONFIG } from "@/data/institutional";
import {
  ensureGsapRegistered,
  prefersReducedMotion,
} from "@/components/animations/GsapRegistry";

export function Header() {
  const [open, setOpen] = useState(false);
  const [activeId, setActiveId] = useState<string>("inicio");
  const progressRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (prefersReducedMotion() || !progressRef.current) return;
    const gsap = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.fromTo(
        progressRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.2,
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) =>
      document.getElementById(item.id)
    ).filter((el): el is HTMLElement => Boolean(el));
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-30% 0px -55% 0px", threshold: [0.1, 0.35, 0.6] }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  }, [open]);

  return (
    <header className="site-header">
      <div className="page-container header-inner">
        <Link
          href="/#inicio"
          className="wordmark"
          aria-label="Debora Deola Advogada — início"
        >
          <span className="wordmark-monogram" aria-hidden="true">
            DD
          </span>
          <span className="wordmark-text">
            <span>
              DEBORA DEOLA<em>.</em>
            </span>
            <small>ADVOGADA · FAMÍLIA &amp; SUCESSÕES</small>
          </span>
        </Link>

        <nav className="desktop-nav" aria-label="Navegação principal">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.id}
              href={`/${item.href}`}
              className={activeId === item.id ? "is-active" : ""}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Instagram ${SITE_CONFIG.instagramHandle}`}
            className="inline-flex h-11 w-11 items-center justify-center border border-cream-border text-navy-deep transition-colors hover:border-navy-deep hover:bg-navy-deep hover:text-off-white"
          >
            <Instagram size={17} aria-hidden="true" />
          </a>

          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-button editorial-button-solid header-contact"
          >
            <span>Falar no WhatsApp</span>
            <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>

        <button
          type="button"
          className="mobile-menu-button h-11 w-11 items-center justify-center text-navy-deep"
          aria-label={open ? "Fechar menu" : "Abrir menu"}
          aria-expanded={open}
          aria-controls="mobile-navigation"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {open && (
        <nav
          id="mobile-navigation"
          className="mobile-nav"
          aria-label="Navegação mobile"
        >
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.id}
              href={`/${item.href}`}
              onClick={() => setOpen(false)}
            >
              <span>{item.label}</span>
              <ArrowUpRight size={18} aria-hidden="true" />
            </Link>
          ))}
          <a
            href={SITE_CONFIG.whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className="mt-4 editorial-button editorial-button-solid w-full"
          >
            <span>WhatsApp {SITE_CONFIG.phoneDisplay}</span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </nav>
      )}
      <div
        ref={progressRef}
        aria-hidden="true"
        className="h-[2px] w-full origin-left scale-x-0 bg-gold"
      />
    </header>
  );
}
