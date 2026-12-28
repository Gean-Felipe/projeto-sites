import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { SITE_CONFIG } from "@/data/institutional";

export const metadata: Metadata = {
  title: "Política de Privacidade",
  description:
    "Política de Privacidade e proteção de dados do site institucional de Debora Deola | Advogada.",
};

export default function PrivacyPolicyPage() {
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
          Política de Privacidade
        </h1>

        <div className="mt-8 space-y-6 text-base leading-relaxed text-slate-dark">
          <p>
            Este site institucional de <strong>{SITE_CONFIG.name}</strong> tem
            caráter informativo e tem como objetivo apresentar a atuação em{" "}
            {SITE_CONFIG.specialty}, em Mato Grosso e por atendimento online,
            disponibilizando seus canais oficiais de contato.
          </p>

          <h2 className="pt-4 font-serif text-2xl font-medium text-navy-deep">
            1. Coleta e uso de informações
          </h2>
          <p>
            Este site não coleta nem armazena dados pessoais sensíveis em banco
            de dados próprio por meio de formulários automáticos. Quando o
            visitante opta por iniciar conversa pelo link oficial do WhatsApp (
            {SITE_CONFIG.phoneDisplay}) ou visitar o perfil no Instagram (
            {SITE_CONFIG.instagramHandle}), a comunicação ocorre diretamente
            nessas plataformas, sujeita às suas respectivas políticas de
            segurança e privacidade.
          </p>

          <h2 className="pt-4 font-serif text-2xl font-medium text-navy-deep">
            2. Sigilo profissional e finalidade do atendimento
          </h2>
          <p>
            Todas as informações e documentos compartilhados durante uma
            consulta ou triagem jurídica são tratados sob estrito dever de
            sigilo profissional da advocacia, sendo utilizados exclusivamente
            para orientar o interessado e conduzir as medidas jurídicas
            eventualmente contratadas.
          </p>

          <h2 className="pt-4 font-serif text-2xl font-medium text-navy-deep">
            3. Direitos do titular (LGPD)
          </h2>
          <p>
            Em conformidade com a Lei Geral de Proteção de Dados (Lei nº
            13.709/2018), o titular pode solicitar esclarecimentos sobre o
            tratamento de suas informações ou requerer a atualização e exclusão
            de dados compartilhados em atendimento preliminar, entrando em
            contato diretamente pelo canal oficial divulgado neste site.
          </p>
        </div>
      </div>
    </section>
  );
}
