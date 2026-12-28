"use client";

import React, { useState } from "react";
import { ArrowRight, Check, MessageCircle, Phone } from "lucide-react";
import {
  buildWhatsAppUrl,
  OFFICE_INFO,
  TRIAGE_OPTIONS,
} from "@/data/office";

export function ContactTriageSection() {
  const [selectedId, setSelectedId] = useState<string>(TRIAGE_OPTIONS[0].id);
  const selected =
    TRIAGE_OPTIONS.find((item) => item.id === selectedId) ?? TRIAGE_OPTIONS[0];
  const whatsappUrl = buildWhatsAppUrl(selected.message);

  return (
    <section
      id="contato"
      className="hero-surface border-b border-[#C9A45C]/25 py-20 text-[#F7F4EE] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Texto e opções de triagem (7 cols) */}
          <div className="min-w-0 lg:col-span-7">
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#C9A45C] uppercase sm:text-xs">
              Primeiro Contato Direto
            </p>
            <div className="reveal-mask mt-4">
              <h2
                data-reveal="line"
                className="font-serif text-[2.1rem] font-semibold leading-[1.08] tracking-[-0.015em] text-[#F7F4EE] sm:text-5xl"
              >
                Selecione o assunto e inicie a conversa pelo WhatsApp
              </h2>
            </div>
            <p className="mt-5 max-w-xl text-base leading-[1.7] text-[#C8D1DE]">
              Escolha abaixo o motivo mais próximo da sua situação para abrir o
              WhatsApp já com uma mensagem organizada.
            </p>

            <fieldset className="mt-9">
              <legend className="sr-only">Selecione o assunto previdenciário</legend>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {TRIAGE_OPTIONS.map((option) => {
                  const isSelected = option.id === selectedId;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedId(option.id)}
                      aria-pressed={isSelected}
                      className={`flex min-h-[86px] flex-col items-start justify-between border p-5 text-left transition-colors ${
                        isSelected
                          ? "border-[#DFC180] bg-[#C9A45C]/15 text-[#F7F4EE]"
                          : "border-[#C9A45C]/25 bg-[#0C1E38]/55 text-[#C8D1DE] hover:border-[#C9A45C]/60 hover:text-[#F7F4EE]"
                      }`}
                    >
                      <div className="flex w-full items-start justify-between gap-3">
                        <span className="font-serif text-xl font-semibold leading-tight text-[#F7F4EE]">
                          {option.label}
                        </span>
                        <span
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border ${
                            isSelected
                              ? "border-[#DFC180] bg-[#DFC180] text-[#071426]"
                              : "border-[#C9A45C]/40"
                          }`}
                          aria-hidden="true"
                        >
                          {isSelected && <Check className="h-3.5 w-3.5" strokeWidth={2.4} />}
                        </span>
                      </div>
                      <span className="mt-2.5 text-xs leading-relaxed text-[#C8D1DE]">
                        {option.helper}
                      </span>
                    </button>
                  );
                })}
              </div>
            </fieldset>
          </div>

          {/* Prévia da mensagem e CTA principal (5 cols) */}
          <div className="min-w-0 lg:col-span-5 lg:pt-14">
            <div className="border border-[#C9A45C]/35 bg-[#0C1E38]/85 p-6 sm:p-8">
              <p className="font-mono text-[11px] tracking-[0.16em] text-[#C9A45C] uppercase">
                Prévia da mensagem
              </p>

              <div className="mt-4 border-l-2 border-[#DFC180] bg-[#071426]/80 px-4 py-4">
                <p className="text-sm leading-[1.68] text-[#F7F4EE]">
                  “{selected.message}”
                </p>
              </div>

              <div className="mt-7">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-testid="triage-whatsapp-cta"
                  className="btn-editorial-primary w-full"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.9} />
                  <span>Abrir conversa no WhatsApp</span>
                  <ArrowRight
                    className="btn-arrow h-4 w-4 shrink-0"
                    strokeWidth={1.8}
                  />
                </a>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-[#F7F4EE]/10 pt-5 text-sm">
                <span className="flex items-center gap-2 text-[#C8D1DE]">
                  <Phone className="h-4 w-4 shrink-0 text-[#C9A45C]" strokeWidth={1.6} />
                  <span>Telefone / WhatsApp</span>
                </span>
                <a
                  href={`tel:+${OFFICE_INFO.phoneDigits}`}
                  className="whitespace-nowrap font-mono text-xs font-medium tracking-wider text-[#DFC180] hover:text-[#F7F4EE] sm:text-sm"
                >
                  {OFFICE_INFO.phoneFormatted}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
