import React from "react";
import { ArrowDownRight, ArrowRight, MessageCircle } from "lucide-react";
import { JusticeSealSvg } from "@/components/brand/JusticeEmblem";
import { buildWhatsAppUrl, OFFICE_INFO } from "@/data/office";

const HERO_INDEX_LINKS = [
  {
    index: "01",
    label: "BPC/LOAS Negado",
    note: "Entenda possibilidades de revisão",
    href: "#bpc-loas",
  },
  {
    index: "02",
    label: "Aposentadorias e CNIS",
    note: "Análise técnica do histórico contributivo",
    href: "#atuacao",
  },
  {
    index: "03",
    label: "Presencial e Online",
    note: "Itaperuna/RJ · CEP 28300-000",
    href: "#escritorio",
  },
] as const;

export function HeroSection() {
  const whatsappHeroUrl = buildWhatsAppUrl(
    "Olá, Dr. Adilson! Vi seu site e gostaria de orientação sobre um benefício do INSS."
  );

  return (
    <section
      id="inicio"
      className="hero-surface relative border-b border-[#C9A45C]/25 pt-28 pb-10 sm:pt-32 sm:pb-12 lg:pt-36 lg:pb-14"
    >
      {/* Linha arquitetônica superior sutil */}
      <div
        className="pointer-events-none absolute inset-x-0 top-20 h-px bg-gradient-to-r from-transparent via-[#C9A45C]/30 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Coluna Editorial Principal (7 cols) */}
          <div className="min-w-0 lg:col-span-7">
            <div className="flex items-start gap-4 sm:gap-5">
              {/* Filete vertical dourado — eco direto da identidade visual */}
              <div
                className="gold-rule-vertical mt-1 hidden h-44 w-[2px] shrink-0 sm:block lg:h-52"
                aria-hidden="true"
              />

              <div className="min-w-0">
                <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#DFC180] uppercase sm:text-xs">
                  Direito Previdenciário ·{" "}
                  <span className="whitespace-nowrap">{OFFICE_INFO.oab}</span>
                </p>

                <h1 className="text-balance mt-5 font-serif text-[2.25rem] font-semibold leading-[1.06] tracking-[-0.02em] text-[#F7F4EE] sm:text-5xl lg:text-[3.9rem] xl:text-[4.2rem]">
                  A negativa do INSS não encerra, necessariamente,{" "}
                  <span className="italic text-[#DFC180] sm:whitespace-nowrap">
                    o seu direito.
                  </span>
                </h1>

                <p className="mt-6 max-w-xl text-base leading-[1.7] text-[#C8D1DE] sm:text-[1.0625rem]">
                  Atuação técnica em{" "}
                  <strong className="font-semibold text-[#F7F4EE]">
                    BPC/LOAS, aposentadorias e benefícios do INSS
                  </strong>
                  . Orientação clara para avaliar indeferimentos, organizar
                  documentação e definir o caminho adequado ao seu caso — em
                  Itaperuna/RJ ou online.
                </p>

                <div className="mt-9 flex flex-col flex-wrap items-stretch gap-4 sm:flex-row sm:items-center sm:gap-x-6 sm:gap-y-4">
                  <a
                    href={whatsappHeroUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-editorial-primary w-full whitespace-nowrap sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4 shrink-0" strokeWidth={1.9} />
                    <span>Conversar pelo WhatsApp</span>
                    <ArrowRight
                      className="btn-arrow h-4 w-4 shrink-0"
                      strokeWidth={1.8}
                    />
                  </a>

                  <a
                    href="#bpc-loas"
                    className="editorial-link self-start whitespace-nowrap text-sm font-medium text-[#DFC180] transition-colors hover:text-[#F7F4EE] sm:self-center"
                  >
                    <span>Entender revisão de BPC/LOAS</span>
                    <ArrowDownRight className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Painel Institucional Vetorial (5 cols) — zero fotos */}
          <aside
            className="min-w-0 lg:col-span-5"
            aria-label="Ficha institucional de Adilson Lopes"
          >
            <div className="border border-[#C9A45C]/30 bg-[#0C1E38]/75 p-6 sm:p-8 lg:p-9">
              <div className="flex flex-col items-center border-b border-[#C9A45C]/25 pb-7 text-center">
                <JusticeSealSvg className="h-36 w-36 sm:h-40 sm:w-40" />
                <p className="mt-5 font-serif text-2xl font-semibold tracking-wide text-[#F7F4EE] sm:text-[1.7rem]">
                  {OFFICE_INFO.brandName}
                </p>
                <p className="mt-1 text-sm text-[#C8D1DE]">
                  {OFFICE_INFO.professionalTitle}
                </p>
              </div>

              <dl className="divide-y divide-[#F7F4EE]/10 text-sm">
                <div className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center sm:gap-4">
                  <dt className="font-mono text-[11px] tracking-[0.14em] text-[#C9A45C] uppercase">
                    Registro
                  </dt>
                  <dd className="font-medium text-[#F7F4EE]">{OFFICE_INFO.oab}</dd>
                </div>
                <div className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center sm:gap-4">
                  <dt className="font-mono text-[11px] tracking-[0.14em] text-[#C9A45C] uppercase">
                    Atuação
                  </dt>
                  <dd className="font-medium text-[#F7F4EE] sm:text-right">
                    <span className="whitespace-nowrap">BPC/LOAS</span>{" "}
                    <span aria-hidden="true">·</span>{" "}
                    <span className="whitespace-nowrap">Aposentadorias</span>{" "}
                    <span aria-hidden="true">·</span>{" "}
                    <span className="whitespace-nowrap">INSS</span>
                  </dd>
                </div>
                <div className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center sm:gap-4">
                  <dt className="font-mono text-[11px] tracking-[0.14em] text-[#C9A45C] uppercase">
                    Sede
                  </dt>
                  <dd className="text-[#C8D1DE] sm:text-right">
                    {OFFICE_INFO.addressStreet}, {OFFICE_INFO.addressCityState}
                  </dd>
                </div>
                <div className="flex flex-col justify-between gap-1 py-3.5 sm:flex-row sm:items-center sm:gap-4">
                  <dt className="font-mono text-[11px] tracking-[0.14em] text-[#C9A45C] uppercase">
                    WhatsApp
                  </dt>
                  <dd>
                    <a
                      href={whatsappHeroUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#DFC180] transition-colors hover:text-[#F7F4EE]"
                    >
                      {OFFICE_INFO.phoneFormatted}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>

        {/* Rodapé do Hero com índices editoriais (inspiração Calder Venn / Ventr) */}
        <div className="mt-14 grid grid-cols-1 border-t border-[#C9A45C]/25 sm:mt-16 md:grid-cols-3">
          {HERO_INDEX_LINKS.map((item, idx) => (
            <a
              key={item.index}
              href={item.href}
              className={`group flex items-start justify-between gap-4 py-5 transition-colors hover:bg-[#C9A45C]/[0.05] sm:py-6 ${
                idx > 0
                  ? "border-t border-[#C9A45C]/20 md:border-t-0 md:border-l md:pl-7"
                  : ""
              } ${idx < 2 ? "md:pr-7" : ""}`}
            >
              <div className="min-w-0">
                <span className="font-mono text-[11px] tracking-[0.16em] text-[#C9A45C]">
                  {item.index}
                </span>
                <p className="mt-1.5 font-serif text-xl font-semibold text-[#F7F4EE] transition-colors group-hover:text-[#DFC180]">
                  {item.label}
                </p>
                <p className="mt-1 text-sm text-[#C8D1DE]">{item.note}</p>
              </div>
              <ArrowDownRight
                className="mt-1 h-4 w-4 shrink-0 text-[#C9A45C] transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                strokeWidth={1.6}
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
