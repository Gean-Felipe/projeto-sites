"use client";

import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import { PROCESS_CHAPTERS } from "@/data/office";

export function ProcessRailSection() {
  const [activeStep, setActiveStep] = useState(0);
  const current = PROCESS_CHAPTERS[activeStep];
  const progressPercent = ((activeStep + 1) / PROCESS_CHAPTERS.length) * 100;

  return (
    <section
      id="como-funciona"
      className="surface-ivory border-b border-[#0B1728]/15 bg-[#F5F1E8] py-20 text-[#0B1728] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#7A5B1F] uppercase sm:text-xs">
              Como Funciona o Atendimento
            </p>
            <div className="reveal-mask mt-4">
              <h2
                data-reveal="line"
                className="font-serif text-[2.1rem] font-semibold leading-[1.08] tracking-[-0.015em] text-[#0B1728] sm:text-5xl"
              >
                Clareza em cada etapa, da primeira conversa ao acompanhamento
              </h2>
            </div>
          </div>

          <p className="font-mono text-xs tracking-[0.14em] text-[#7A5B1F] uppercase">
            Etapa {current.index} / 0{PROCESS_CHAPTERS.length}
          </p>
        </div>

        {/* Barra de progresso contínua (inspiração ReactBits Chapter Rail + Skiper 19) */}
        <div className="mt-12" aria-hidden="true">
          <div className="h-[2px] w-full bg-[#0B1728]/15">
            <div
              className="h-full bg-[#7A5B1F] transition-all duration-300 ease-out"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        {/* Capítulos interativos — 1 coluna abaixo de 360px evita overflow em "04 Acompanhamento" */}
        <div
          className="mt-4 grid grid-cols-1 gap-2 min-[360px]:grid-cols-2 min-[360px]:gap-3 lg:grid-cols-4 lg:gap-6"
          role="tablist"
          aria-label="Etapas do atendimento previdenciário"
        >
          {PROCESS_CHAPTERS.map((chapter, idx) => {
            const isActive = idx === activeStep;
            return (
              <button
                key={chapter.index}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveStep(idx)}
                className={`flex min-h-[64px] min-w-0 flex-col items-start justify-center border-b-2 px-3 py-3 text-left transition-colors ${
                  isActive
                    ? "border-[#7A5B1F] bg-[#EDE6D8] text-[#0B1728]"
                    : "border-transparent text-[#3F4E63] hover:bg-[#EDE6D8]/60 hover:text-[#0B1728]"
                }`}
              >
                <span
                  className={`font-mono text-[11px] tracking-[0.16em] ${
                    isActive ? "text-[#7A5B1F]" : "text-[#3F4E63]"
                  }`}
                >
                  {chapter.index}
                </span>
                <span className="mt-1 font-serif text-lg font-semibold leading-tight sm:text-xl">
                  {chapter.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Detalhe da etapa ativa */}
        <div
          role="tabpanel"
          className="mt-10 grid grid-cols-1 gap-8 border-y border-[#0B1728]/15 py-9 lg:grid-cols-12 lg:items-center lg:gap-12 lg:py-12"
        >
          <div className="min-w-0 lg:col-span-2">
            <span className="font-serif text-6xl font-semibold leading-none text-[#7A5B1F]/85 sm:text-7xl">
              {current.index}
            </span>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <h3 className="font-serif text-3xl font-semibold leading-tight text-[#0B1728]">
              {current.title}
            </h3>
            <p className="mt-4 max-w-[60ch] text-base leading-[1.7] text-[#3F4E63]">
              {current.description}
            </p>
          </div>

          <div className="min-w-0 border-t border-[#0B1728]/15 pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            <p className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#7A5B1F] uppercase">
              O que você recebe nesta etapa
            </p>
            <p className="mt-2.5 text-sm font-medium leading-[1.6] text-[#0B1728]">
              {current.deliverable}
            </p>

            {activeStep < PROCESS_CHAPTERS.length - 1 ? (
              <button
                type="button"
                onClick={() => setActiveStep((prev) => prev + 1)}
                className="editorial-link mt-5 text-sm font-semibold text-[#7A5B1F] hover:text-[#0B1728]"
              >
                <span>Ver próxima etapa</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
              </button>
            ) : (
              <a
                href="#contato"
                className="editorial-link mt-5 text-sm font-semibold text-[#7A5B1F] hover:text-[#0B1728]"
              >
                <span>Iniciar conversa no WhatsApp</span>
                <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
