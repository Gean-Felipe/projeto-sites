"use client";

import React, { useRef, useState } from "react";
import { ArrowRight, Check, FileText, MessageCircle } from "lucide-react";
import { buildWhatsAppUrl, PRACTICE_DOSSIERS } from "@/data/office";

export function PracticeDossierSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const activeDossier = PRACTICE_DOSSIERS[activeIndex];

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLButtonElement>,
    idx: number
  ) => {
    const total = PRACTICE_DOSSIERS.length;
    let nextIdx: number | null = null;

    if (event.key === "ArrowRight" || event.key === "ArrowDown") {
      nextIdx = (idx + 1) % total;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
      nextIdx = (idx - 1 + total) % total;
    } else if (event.key === "Home") {
      nextIdx = 0;
    } else if (event.key === "End") {
      nextIdx = total - 1;
    }

    if (nextIdx !== null) {
      event.preventDefault();
      setActiveIndex(nextIdx);
      tabRefs.current[nextIdx]?.focus();
    }
  };

  return (
    <section
      id="atuacao"
      className="border-b border-[#C9A45C]/25 bg-[#071426] py-20 text-[#F7F4EE] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#C9A45C] uppercase sm:text-xs">
              Dossiê de Atuação Previdenciária
            </p>
            <div className="reveal-mask mt-4">
              <h2
                data-reveal="line"
                className="font-serif text-[2.1rem] font-semibold leading-[1.08] tracking-[-0.015em] text-[#F7F4EE] sm:text-5xl"
              >
                Áreas atendidas com análise técnica individual
              </h2>
            </div>
          </div>

          <p className="max-w-md text-sm leading-[1.68] text-[#C8D1DE] sm:text-base">
            Selecione uma frente abaixo para visualizar situações comuns
            analisadas e os documentos normalmente conferidos no atendimento.
          </p>
        </div>

        {/* Abas acessíveis (inspiração Animate UI) — grid responsivo sem overflow */}
        <div
          role="tablist"
          aria-label="Áreas de atuação em Direito Previdenciário"
          className="mt-12 grid grid-cols-1 border-y border-[#C9A45C]/30 sm:grid-cols-2 lg:grid-cols-4"
        >
          {PRACTICE_DOSSIERS.map((dossier, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={dossier.id}
                ref={(el) => {
                  tabRefs.current[idx] = el;
                }}
                role="tab"
                type="button"
                id={`tab-${dossier.id}`}
                aria-selected={isActive}
                aria-controls={`panel-${dossier.id}`}
                tabIndex={isActive ? 0 : -1}
                onClick={() => setActiveIndex(idx)}
                onKeyDown={(e) => handleKeyDown(e, idx)}
                className={`relative flex min-h-[60px] items-center gap-3 px-4 py-4 text-left transition-colors sm:px-5 ${
                  idx > 0
                    ? "border-t border-[#C9A45C]/20 sm:border-t-0"
                    : ""
                } ${
                  idx % 2 === 1 ? "sm:border-l sm:border-[#C9A45C]/20" : ""
                } ${
                  idx >= 2 ? "sm:border-t sm:border-[#C9A45C]/20 lg:border-t-0" : ""
                } ${
                  idx > 0 ? "lg:border-l lg:border-[#C9A45C]/20" : ""
                } ${
                  isActive
                    ? "bg-[#C9A45C]/15 text-[#F7F4EE]"
                    : "text-[#C8D1DE] hover:bg-[#F7F4EE]/[0.04] hover:text-[#F7F4EE]"
                }`}
              >
                <span
                  className={`font-mono text-[11px] tracking-[0.14em] ${
                    isActive ? "text-[#DFC180]" : "text-[#C9A45C]/75"
                  }`}
                >
                  {dossier.code}
                </span>
                <span className="font-serif text-lg font-semibold leading-tight sm:text-xl">
                  {dossier.tabLabel}
                </span>
                {isActive && (
                  <span
                    className="absolute inset-x-0 bottom-0 h-[2px] bg-[#DFC180]"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Painel do Dossiê Selecionado */}
        <div
          role="tabpanel"
          id={`panel-${activeDossier.id}`}
          aria-labelledby={`tab-${activeDossier.id}`}
          className="border-b border-[#C9A45C]/25 bg-[#0C1E38]/60 p-6 sm:p-9 lg:p-12"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Síntese e CTA (5 cols) */}
            <div className="min-w-0 lg:col-span-5">
              <span className="font-mono text-[11px] tracking-[0.18em] text-[#C9A45C] uppercase">
                Frente {activeDossier.code} · INSS
              </span>
              <h3 className="mt-3 font-serif text-3xl font-semibold leading-[1.12] text-[#F7F4EE] sm:text-[2.1rem]">
                {activeDossier.title}
              </h3>
              <p className="mt-5 text-base leading-[1.7] text-[#C8D1DE]">
                {activeDossier.lead}
              </p>

              <div className="mt-8">
                <a
                  href={buildWhatsAppUrl(activeDossier.whatsappMessage)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-editorial-primary w-full sm:w-auto"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.9} />
                  <span>{activeDossier.ctaLabel}</span>
                  <ArrowRight
                    className="btn-arrow h-4 w-4 shrink-0"
                    strokeWidth={1.8}
                  />
                </a>
              </div>
            </div>

            {/* Listas estruturadas (7 cols) */}
            <div className="grid min-w-0 grid-cols-1 gap-8 md:grid-cols-2 lg:col-span-7 lg:border-l lg:border-[#C9A45C]/20 lg:pl-10">
              <div>
                <h4 className="flex items-center gap-2 border-b border-[#C9A45C]/25 pb-3 font-mono text-[11px] font-medium tracking-[0.16em] text-[#DFC180] uppercase">
                  <Check className="h-3.5 w-3.5 shrink-0" strokeWidth={1.8} />
                  <span>Situações Comuns</span>
                </h4>
                <ul className="mt-5 space-y-4">
                  {activeDossier.situations.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-sm leading-[1.6] text-[#F7F4EE]/92"
                    >
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#C9A45C]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="flex items-center gap-2 border-b border-[#C9A45C]/25 pb-3 font-mono text-[11px] font-medium tracking-[0.16em] text-[#DFC180] uppercase">
                  <FileText className="h-3.5 w-3.5 shrink-0" strokeWidth={1.7} />
                  <span>Documentos Conferidos</span>
                </h4>
                <ul className="mt-5 space-y-4">
                  {activeDossier.documents.map((doc) => (
                    <li
                      key={doc}
                      className="flex items-start gap-3 text-sm leading-[1.6] text-[#C8D1DE]"
                    >
                      <span
                        className="mt-2 h-px w-3 shrink-0 bg-[#C9A45C]"
                        aria-hidden="true"
                      />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
