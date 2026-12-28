import React from "react";
import {
  ArrowUpRight,
  Globe,
  Instagram,
  MapPin,
  MessageCircle,
} from "lucide-react";
import { buildWhatsAppUrl, OFFICE_INFO } from "@/data/office";

export function FirmPresenceSection() {
  const scheduleUrl = buildWhatsAppUrl(
    "Olá, Dr. Adilson! Gostaria de verificar horários para atendimento presencial em Itaperuna ou online."
  );

  return (
    <section
      id="escritorio"
      className="office-surface border-b border-[#C9A45C]/25 py-20 text-[#F7F4EE] sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Identidade e Presença (7 cols) */}
          <div className="min-w-0 lg:col-span-7">
            <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#C9A45C] uppercase sm:text-xs">
              O Escritório · {OFFICE_INFO.oab}
            </p>
            <div className="reveal-mask mt-4">
              <h2
                data-reveal="line"
                className="font-serif text-[2.1rem] font-semibold leading-[1.08] tracking-[-0.015em] text-[#F7F4EE] sm:text-5xl"
              >
                Atendimento próximo em Itaperuna/RJ e estrutura online
              </h2>
            </div>

            <p className="mt-6 max-w-xl text-base leading-[1.7] text-[#C8D1DE]">
              A atuação em Direito Previdenciário exige escuta atenta, leitura
              técnica da documentação e comunicação honesta com o segurado e sua
              família. O escritório recebe presencialmente em Itaperuna/RJ e
              também oferece acompanhamento integral em ambiente digital.
            </p>

            <div className="mt-10 grid grid-cols-1 gap-8 border-t border-[#C9A45C]/25 pt-8 sm:grid-cols-2">
              <div data-reveal="fade" className="min-w-0">
                <div className="flex items-center gap-2.5 text-[#DFC180]">
                  <MapPin className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                  <h3 className="font-mono text-[11px] font-medium tracking-[0.16em] uppercase">
                    Atendimento Presencial
                  </h3>
                </div>
                <p className="mt-3 font-serif text-2xl font-semibold text-[#F7F4EE]">
                  {OFFICE_INFO.addressStreet}
                </p>
                <p className="mt-1 text-sm text-[#C8D1DE]">
                  {OFFICE_INFO.addressCityState} ·{" "}
                  <span className="whitespace-nowrap">{OFFICE_INFO.addressPostal}</span>
                </p>
                <a
                  href={OFFICE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link mt-4 text-sm font-medium text-[#DFC180] hover:text-[#F7F4EE]"
                >
                  <span>Abrir localização no mapa</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                </a>
              </div>

              <div data-reveal="fade" className="min-w-0">
                <div className="flex items-center gap-2.5 text-[#DFC180]">
                  <Globe className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                  <h3 className="font-mono text-[11px] font-medium tracking-[0.16em] uppercase">
                    Atendimento Online
                  </h3>
                </div>
                <p className="mt-3 font-serif text-2xl font-semibold text-[#F7F4EE]">
                  WhatsApp e envio digital
                </p>
                <p className="mt-1 text-sm leading-[1.6] text-[#C8D1DE]">
                  Triagem, orientação documental e atualizações do caso com
                  segurança e agilidade para quem está fora de Itaperuna.
                </p>
                <a
                  href={scheduleUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link mt-4 text-sm font-medium text-[#DFC180] hover:text-[#F7F4EE]"
                >
                  <span>Consultar horários disponíveis</span>
                  <MessageCircle className="h-4 w-4" strokeWidth={1.6} />
                </a>
              </div>
            </div>
          </div>

          {/* Painel Editorial Instagram @adv.adilsonlopes (5 cols) — sem feed fotográfico externo */}
          <aside className="min-w-0 lg:col-span-5" aria-label="Canal informativo no Instagram">
            <div className="flex h-full flex-col justify-between border border-[#C9A45C]/30 bg-[#071426]/85 p-7 sm:p-9">
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-[#C9A45C]/25 pb-5">
                  <div className="flex items-center gap-2.5 text-[#DFC180]">
                    <Instagram className="h-4 w-4 shrink-0" strokeWidth={1.6} />
                    <span className="font-mono text-[11px] tracking-[0.16em] uppercase">
                      Conteúdo Informativo
                    </span>
                  </div>
                  <span className="font-mono text-[11px] text-[#C8D1DE]">
                    Instagram
                  </span>
                </div>

                <p className="mt-6 font-serif text-3xl font-semibold leading-tight text-[#F7F4EE]">
                  {OFFICE_INFO.instagramHandle}
                </p>

                <p className="mt-4 text-sm leading-[1.7] text-[#C8D1DE]">
                  Publicações periódicas em linguagem acessível sobre direitos
                  previdenciários, documentos necessários para o INSS,
                  aposentadorias e situações envolvendo BPC/LOAS.
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[#F7F4EE]/10 pt-5 text-sm text-[#F7F4EE]/90">
                  <li className="flex items-center gap-2.5">
                    <span className="h-px w-3 bg-[#C9A45C]" aria-hidden="true" />
                    <span>Orientações sobre BPC/LOAS</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-px w-3 bg-[#C9A45C]" aria-hidden="true" />
                    <span>Conferência de documentos do INSS</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span className="h-px w-3 bg-[#C9A45C]" aria-hidden="true" />
                    <span>Aposentadorias e indeferimentos</span>
                  </li>
                </ul>
              </div>

              <div className="mt-8">
                <a
                  href={OFFICE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-editorial-outline-dark w-full"
                >
                  <Instagram className="h-4 w-4 text-[#C9A45C]" strokeWidth={1.6} />
                  <span>Acessar perfil oficial</span>
                  <ArrowUpRight className="h-4 w-4" strokeWidth={1.6} />
                </a>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
