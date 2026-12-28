"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function EditorialMotion() {
  useEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Desenho progressivo único e rápido do selo SVG sem bloquear leitura
      const svgPaths = gsap.utils.toArray<SVGGeometryElement>(
        '[data-draw="stroke"], [data-draw="circle"]'
      );

      svgPaths.forEach((path, idx) => {
        try {
          const length = path.getTotalLength();
          gsap.fromTo(
            path,
            { strokeDasharray: length, strokeDashoffset: length },
            {
              strokeDashoffset: 0,
              duration: 0.72,
              ease: "power2.out",
              delay: 0.06 + idx * 0.025,
              clearProps: "strokeDasharray,strokeDashoffset",
            }
          );
        } catch {
          // Elementos SVG não mensuráveis permanecem visíveis
        }
      });

      // Mantém todo conteúdo visível em 100% no primeiro frame (acessibilidade + full-page snapshots)
      // e aplica entrada vertical sutil ao entrar no viewport
      const fadeElements = gsap.utils.toArray<HTMLElement>('[data-reveal="fade"]');
      fadeElements.forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 92%",
          once: true,
          onEnter: () => {
            gsap.fromTo(
              el,
              { y: 16 },
              {
                y: 0,
                duration: 0.55,
                ease: "power2.out",
                clearProps: "transform",
              }
            );
          },
        });
      });

      const lineElements = gsap.utils.toArray<HTMLElement>('[data-reveal="line"]');
      lineElements.forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 92%",
          once: true,
          onEnter: () => {
            gsap.fromTo(
              el,
              { yPercent: 14 },
              {
                yPercent: 0,
                duration: 0.6,
                ease: "power3.out",
                clearProps: "transform",
              }
            );
          },
        });
      });

      const rules = gsap.utils.toArray<HTMLElement>('[data-rule="grow"]');
      rules.forEach((rule) => {
        ScrollTrigger.create({
          trigger: rule,
          start: "top 94%",
          once: true,
          onEnter: () => {
            gsap.fromTo(
              rule,
              { scaleX: 0.15, transformOrigin: "left center" },
              {
                scaleX: 1,
                duration: 0.7,
                ease: "power2.out",
                clearProps: "transform",
              }
            );
          },
        });
      });
    });

    return () => {
      mm.revert();
    };
  }, []);

  return null;
}
