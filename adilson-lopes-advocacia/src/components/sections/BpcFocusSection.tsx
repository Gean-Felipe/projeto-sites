import React from "react";
import { ArrowRight, MessageCircle } from "lucide-react";
import { BPC_REVIEW_POINTS, buildWhatsAppUrl } from "@/data/office";

export function BpcFocusSection() {
  const bpcWhatsappUrl = buildWhatsAppUrl(
    "Olá, Dr. Adilson! Meu BPC/LOAS foi negado ou quero entender as possibilidades de revisão."
  );

  return (
    <section
      id="bpc-loas"
      className="surface-ivory border-b border-[#0B1728]/15 bg-[#F5F1E8] py-20 text-[#0B1728] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Coluna Esquerda — Enquadramento editorial */}
          <div className="min-w-0 lg:col-span-5">
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#7A5B1F] uppercase sm:text-xs">
              BPC / LOAS em Foco
            </p>

            <div className="reveal-mask mt-4">
              <h2
                data-reveal="line"
                className="font-serif text-[2.1rem] font-semibold leading-[1.08] tracking-[-0.015em] text-[#0B1728] sm:text-5xl"
              >
                INSS negou seu BPC/LOAS? Entenda as possibilidades de revisão.
              </h2>
            </div>

            <div
              data-rule="grow"
              className="mt-7 h-px w-24 bg-[#7A5B1F]"
              aria-hidden="true"
            />

            <p className="mt-6 text-base leading-[1.7] text-[#3F4E63]">
              A negativa do benefício não significa, necessariamente, o fim do
              seu direito. Cada indeferimento possui um fundamento técnico
              próprio que precisa ser conferido com calma antes do próximo passo.
            </p>

            <div className="mt-8">
              <a
                href={bpcWhatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-editorial-outline-light w-full sm:w-auto"
              >
                <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.7} />
                <span>Analisar negativa de BPC/LOAS</span>
                <ArrowRight
                  className="btn-arrow h-4 w-4 shrink-0"
                  strokeWidth={1.7}
                />
              </a>
            </div>
          </div>

          {/* Coluna Direita — Linhas horizontais editoriais (sem cards repetitivos) */}
          <div className="min-w-0 lg:col-span-7">
            <div className="divide-y divide-[#0B1728]/15 border-y border-[#0B1728]/15">
              {BPC_REVIEW_POINTS.map((point) => (
                <article
                  key={point.index}
                  data-reveal="fade"
                  className="grid grid-cols-1 gap-3 py-8 sm:grid-cols-12 sm:gap-6 sm:py-9"
                >
                  <div className="sm:col-span-2">
                    <span className="font-serif text-3xl font-semibold text-[#7A5B1F] sm:text-4xl">
                      {point.index}
                    </span>
                  </div>
                  <div className="min-w-0 sm:col-span-10">
                    <h3 className="font-serif text-2xl font-semibold leading-snug text-[#0B1728]">
                      {point.title}
                    </h3>
                    <p className="mt-3 text-base leading-[1.68] text-[#0B1728]/85">
                      {point.summary}
                    </p>
                    <p className="mt-2.5 text-sm leading-[1.65] text-[#3F4E63]">
                      {point.detail}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <p className="mt-6 font-mono text-[11px] leading-relaxed tracking-[0.06em] text-[#3F4E63]">
              Nota informativa: a viabilidade de revisão administrativa ou
              judicial depende da análise documental individual de cada caso.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
