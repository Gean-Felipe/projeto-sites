import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { OFFICE_INFO } from "@/data/office";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Política de Privacidade | Adilson Lopes — Advogado Previdenciário",
  description:
    "Diretrizes de transparência e proteção de dados pessoais (LGPD) aplicáveis ao atendimento de Adilson Lopes — Advogado Previdenciário.",
};

export default function PoliticaPrivacidadePage() {
  return (
    <div className="min-h-screen bg-[#F5F1E8] text-[#0B1728]">
      <header className="border-b border-[#0B1728]/15 bg-[#071426] text-[#F7F4EE]">
        <div className="mx-auto flex h-20 max-w-4xl items-center justify-between px-5 sm:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#DFC180] hover:text-[#F7F4EE]"
          >
            <ArrowLeft className="h-4 w-4" strokeWidth={1.7} />
            <span>Voltar ao início</span>
          </Link>
          <span className="font-mono text-[11px] tracking-[0.14em] text-[#C9A45C] uppercase">
            {OFFICE_INFO.oab}
          </span>
        </div>
      </header>

      <main className="surface-ivory mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24">
        <p className="font-mono text-[11px] font-medium tracking-[0.18em] text-[#7A5B1F] uppercase">
          LGPD · Lei nº 13.709/2018
        </p>
        <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight text-[#0B1728] sm:text-5xl">
          Política de Privacidade
        </h1>

        <div className="mt-10 space-y-6 border-t border-[#0B1728]/15 pt-8 text-base leading-[1.75] text-[#3F4E63]">
          <p>
            Este site não realiza coleta automática de dados pessoais por meio
            de formulários de cadastro, não utiliza cookies de publicidade nem
            incorpora widgets de rastreamento de redes sociais.
          </p>
          <p>
            Quando o visitante opta voluntariamente por clicar em um botão de
            contato, ele é direcionado ao aplicativo oficial do WhatsApp (
            <strong className="font-semibold text-[#0B1728]">
              {OFFICE_INFO.phoneFormatted}
            </strong>
            ), plataforma de terceiros regida por seus próprios termos de uso e
            política de privacidade.
          </p>
          <p>
            Informações e documentos eventualmente encaminhados durante o
            atendimento são tratados exclusivamente para análise jurídica e
            execução dos serviços solicitados, sob sigilo profissional e em
            observância à Lei Geral de Proteção de Dados (Lei nº 13.709/2018).
          </p>
          <p>
            Para dúvidas ou solicitações relacionadas a dados pessoais tratados
            em razão do atendimento, entre em contato diretamente pelo telefone{" "}
            <strong className="font-semibold text-[#0B1728]">
              {OFFICE_INFO.phoneFormatted}
            </strong>{" "}
            ou no endereço {OFFICE_INFO.addressStreet} —{" "}
            {OFFICE_INFO.addressCityState} —{" "}
            <span className="whitespace-nowrap">{OFFICE_INFO.addressPostal}</span>.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
