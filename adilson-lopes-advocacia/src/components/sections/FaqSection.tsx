"use client";

import React, { useState } from "react";
import { Plus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/office";

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  const toggleItem = (id: string) => {
    setOpenId((current) => (current === id ? null : id));
  };

  return (
    <section
      id="duvidas"
      className="surface-ivory border-b border-[#0B1728]/15 bg-[#F5F1E8] py-20 text-[#0B1728] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="min-w-0 lg:col-span-4">
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#7A5B1F] uppercase sm:text-xs">
              Dúvidas Frequentes
            </p>
            <div className="reveal-mask mt-4">
              <h2
                data-reveal="line"
                className="font-serif text-[2.1rem] font-semibold leading-[1.08] tracking-[-0.015em] text-[#0B1728] sm:text-5xl"
              >
                Perguntas comuns antes do primeiro contato
              </h2>
            </div>
            <p className="mt-5 text-base leading-[1.68] text-[#3F4E63]">
              Respostas objetivas em caráter informativo para orientar sua
              primeira conversa com o escritório.
            </p>
          </div>

          <div className="min-w-0 lg:col-span-8">
            <div className="divide-y divide-[#0B1728]/15 border-y border-[#0B1728]/15">
              {FAQ_ITEMS.map((item) => {
                const isOpen = openId === item.id;
                return (
                  <div key={item.id}>
                    <h3 className="m-0">
                      <button
                        type="button"
                        id={`trigger-${item.id}`}
                        aria-expanded={isOpen}
                        aria-controls={`content-${item.id}`}
                        onClick={() => toggleItem(item.id)}
                        className="flex min-h-[68px] w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[#7A5B1F]"
                      >
                        <span className="font-serif text-xl font-semibold leading-snug text-[#0B1728] sm:text-2xl">
                          {item.question}
                        </span>
                        <span
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#0B1728]/25 text-[#7A5B1F] transition-transform duration-300 ${
                            isOpen ? "rotate-45 border-[#7A5B1F] bg-[#EDE6D8]" : ""
                          }`}
                          aria-hidden="true"
                        >
                          <Plus className="h-4 w-4" strokeWidth={1.7} />
                        </span>
                      </button>
                    </h3>

                    <div
                      id={`content-${item.id}`}
                      role="region"
                      aria-labelledby={`trigger-${item.id}`}
                      data-open={isOpen ? "true" : "false"}
                      className="accordion-panel"
                    >
                      <div className="accordion-panel-inner">
                        <p className="max-w-[66ch] pb-6 text-base leading-[1.72] text-[#3F4E63]">
                          {item.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
