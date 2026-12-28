import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { OFFICE_INFO } from "@/data/office";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Aviso Legal | Adilson Lopes — Advogado Previdenciário",
  description:
    "Informações institucionais e caráter informativo do conteúdo em conformidade com o Provimento nº 205/2021 da OAB.",
};

export default function AvisoLegalPage() {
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
          Documentação Institucional
        </p>
        <h1 className="mt-4 font-serif text-4xl font-semibold leading-tight text-[#0B1728] sm:text-5xl">
          Aviso Legal e Ética Profissional
        </h1>

        <div className="mt-10 space-y-6 border-t border-[#0B1728]/15 pt-8 text-base leading-[1.75] text-[#3F4E63]">
          <p>
            Este site institucional pertence a{" "}
            <strong className="font-semibold text-[#0B1728]">
              {OFFICE_INFO.fullName}
            </strong>
            , regularmente inscrito na Ordem dos Advogados do Brasil sob o nº{" "}
            <strong className="font-semibold text-[#0B1728]">
              {OFFICE_INFO.oab}
            </strong>
            , com endereço profissional em {OFFICE_INFO.addressFull}.
          </p>
          <p>
            Todo o conteúdo disponibilizado possui caráter exclusivamente
            informativo e educativo, em estrita observância ao Código de Ética e
            Disciplina da OAB e ao Provimento nº 205/2021 do Conselho Federal da
            OAB.
          </p>
          <p>
            As explicações sobre BPC/LOAS, aposentadorias, revisões e benefícios
            do INSS não constituem consultoria jurídica individualizada, parecer
            técnico ou promessa de resultado. Cada situação depende de exame
            concreto da documentação, histórico contributivo e legislação
            vigente.
          </p>
          <p>
            O simples envio de mensagem pelo WhatsApp não estabelece
            automaticamente vínculo contratual de prestação de serviços
            advocatícios, que ocorre apenas mediante análise prévia e
            formalização expressa entre as partes.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}
