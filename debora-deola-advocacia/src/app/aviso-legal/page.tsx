import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { LEGAL_DISCLAIMER, SITE_CONFIG } from "@/data/institutional";

export const metadata: Metadata = {
  title: "Aviso Legal",
  description:
    "Aviso legal e diretrizes éticas informativas do site institucional de Debora Deola | Advogada.",
};

export default function LegalNoticePage() {
  return (
    <section className="bg-off-white pt-32 pb-24 sm:pt-40">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-navy-inst transition-colors hover:text-gold-ink"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Voltar para a página inicial</span>
        </Link>

        <h1 className="mt-8 font-serif text-4xl font-medium text-navy-deep sm:text-5xl">
          Aviso Legal
        </h1>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-slate-dark">
          <div className="border-l-2 border-gold bg-white p-6">
            <p className="font-medium text-navy-deep">{LEGAL_DISCLAIMER}</p>
          </div>

          <h2 className="pt-4 font-serif text-2xl font-medium text-navy-deep">
            Natureza informativa e ética profissional
          </h2>
          <p>
            Os textos, artigos e orientações disponibilizados neste portfólio
            institucional de <strong>{SITE_CONFIG.name}</strong> possuem caráter
            exclusivamente educativo e informativo, observando as diretrizes de
            sobriedade e publicidade informativa estabelecidas pela Ordem dos
            Advogados do Brasil (Provimento nº 205/2021 do Conselho Federal da
            OAB).
          </p>

          <h2 className="pt-4 font-serif text-2xl font-medium text-navy-deep">
            Necessidade de análise individualizada
          </h2>
          <p>
            Cada situação familiar, sucessória ou patrimonial apresenta
            particularidades fáticas e documentais próprias. O conteúdo deste
            site não substitui consulta jurídica formal nem representa promessa
            ou garantia de resultado em procedimentos extrajudiciais ou
            processos judiciais.
          </p>
        </div>
      </div>
    </section>
  );
}
