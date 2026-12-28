import React from "react";
import Link from "next/link";
import { Instagram, MapPin, MessageCircle } from "lucide-react";
import { MonogramMark } from "@/components/brand/JusticeEmblem";
import { buildWhatsAppUrl, OFFICE_INFO } from "@/data/office";

export function Footer() {
  const currentYear = new Date().getFullYear();
  const footerWhatsappUrl = buildWhatsAppUrl(
    "Olá, Dr. Adilson! Vim pelo site e gostaria de informações sobre atendimento."
  );

  return (
    <footer className="bg-[#050E1B] text-[#C8D1DE]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Identidade */}
          <div className="min-w-0 lg:col-span-5">
            <div className="flex items-center gap-3.5">
              <MonogramMark className="h-10 w-10 shrink-0" />
              <div>
                <p className="font-serif text-2xl font-semibold text-[#F7F4EE]">
                  {OFFICE_INFO.brandName}
                </p>
                <p className="font-mono text-[11px] tracking-[0.14em] text-[#C9A45C] uppercase">
                  {OFFICE_INFO.professionalTitle} · {OFFICE_INFO.oab}
                </p>
              </div>
            </div>

            <p className="mt-5 max-w-sm text-sm leading-[1.7] text-[#C8D1DE]">
              Atuação dedicada ao Direito Previdenciário: BPC/LOAS,
              aposentadorias, benefícios por incapacidade e análise de negativas
              do INSS.
            </p>
          </div>

          {/* Navegação */}
          <div className="min-w-0 lg:col-span-3">
            <h2 className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#C9A45C] uppercase">
              Navegação
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link href="/#bpc-loas" className="transition-colors hover:text-[#DFC180]">
                  BPC/LOAS em Foco
                </Link>
              </li>
              <li>
                <Link href="/#atuacao" className="transition-colors hover:text-[#DFC180]">
                  Áreas de Atuação
                </Link>
              </li>
              <li>
                <Link href="/#como-funciona" className="transition-colors hover:text-[#DFC180]">
                  Como Funciona
                </Link>
              </li>
              <li>
                <Link href="/#escritorio" className="transition-colors hover:text-[#DFC180]">
                  Escritório e Online
                </Link>
              </li>
              <li>
                <Link href="/#duvidas" className="transition-colors hover:text-[#DFC180]">
                  Dúvidas Frequentes
                </Link>
              </li>
            </ul>
          </div>

          {/* Contato */}
          <div className="min-w-0 lg:col-span-4">
            <h2 className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#C9A45C] uppercase">
              Contato e Endereço
            </h2>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={footerWhatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#F7F4EE] transition-colors hover:text-[#DFC180]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#C9A45C]" strokeWidth={1.6} />
                  <span>WhatsApp: {OFFICE_INFO.phoneFormatted}</span>
                </a>
              </li>
              <li>
                <a
                  href={OFFICE_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 text-[#C8D1DE] transition-colors hover:text-[#DFC180]"
                >
                  <Instagram className="h-4 w-4 shrink-0 text-[#C9A45C]" strokeWidth={1.6} />
                  <span>{OFFICE_INFO.instagramHandle}</span>
                </a>
              </li>
              <li>
                <a
                  href={OFFICE_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-2.5 text-[#C8D1DE] transition-colors hover:text-[#DFC180]"
                >
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C9A45C]" strokeWidth={1.6} />
                  <span>
                    {OFFICE_INFO.addressStreet} — {OFFICE_INFO.addressCityState} —{" "}
                    <span className="whitespace-nowrap">{OFFICE_INFO.addressPostal}</span>
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Barra legal e ética */}
        <div className="mt-14 flex flex-col gap-4 border-t border-[#F7F4EE]/10 pt-8 text-xs leading-relaxed text-[#C8D1DE]/85 md:flex-row md:items-center md:justify-between">
          <p>
            © {currentYear} {OFFICE_INFO.fullName} ({OFFICE_INFO.oab}). Conteúdo
            meramente informativo, em conformidade com o Provimento nº 205/2021
            da OAB.
          </p>

          <div className="flex flex-wrap items-center gap-5 shrink-0">
            <Link
              href="/aviso-legal"
              className="underline decoration-[#C9A45C]/40 underline-offset-4 transition-colors hover:text-[#DFC180]"
            >
              Aviso Legal
            </Link>
            <Link
              href="/politica-de-privacidade"
              className="underline decoration-[#C9A45C]/40 underline-offset-4 transition-colors hover:text-[#DFC180]"
            >
              Privacidade
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
