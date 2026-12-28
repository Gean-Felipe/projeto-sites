"use client";

import { useEffect, useRef } from "react";
import { ArrowUpRight, Instagram } from "lucide-react";
import { INSTAGRAM_POSTS, SITE_CONFIG } from "@/data/institutional";
import {
  ensureGsapRegistered,
  prefersReducedMotion,
} from "@/components/animations/GsapRegistry";

export function InstagramFeedSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const gsap = ensureGsapRegistered();

    const ctx = gsap.context(() => {
      gsap.from("[data-ig-reveal]", {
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
      id="instagram"
      ref={sectionRef}
      aria-labelledby="instagram-heading"
      className="content-section section-space"
    >
      <div className="page-container">
        <p className="eyebrow" data-ig-reveal>
          <span>06 / PUBLICAÇÕES</span>
          <span>INFORMAÇÃO JURÍDICA CLARA E ACESSÍVEL</span>
        </p>

        <div className="section-heading-row" data-ig-reveal>
          <h2 id="instagram-heading" className="section-title">
            ORIENTAÇÕES NO INSTAGRAM.
          </h2>
          <a
            className="text-link"
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            <Instagram size={17} aria-hidden="true" />
            <span>Acompanhe {SITE_CONFIG.instagramHandle}</span>
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>

        <div className="ig-editorial-grid">
          {INSTAGRAM_POSTS.map((post) => (
            <a
              key={post.url}
              href={post.url}
              target="_blank"
              rel="noopener noreferrer"
              className="ig-editorial-card group"
              data-ig-reveal
            >
              <div className="flex items-center justify-between gap-3">
                <span className="ig-card-category">{post.category}</span>
                <span className="text-[10px] tracking-[0.14em] text-gold/75">
                  {post.number}
                </span>
              </div>

              <div className="ig-card-body">
                <h3 className="ig-card-title">
                  {post.titleBefore}
                  <em>{post.titleHighlight}</em>
                  {post.titleAfter}
                </h3>
                <span className="ig-card-rule" />
                <p className="ig-card-summary">{post.summary}</p>
              </div>

              <div className="ig-card-footer">
                <span>Ler no Instagram</span>
                <ArrowUpRight
                  size={17}
                  aria-hidden="true"
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
