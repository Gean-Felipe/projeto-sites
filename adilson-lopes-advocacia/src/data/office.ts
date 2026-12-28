export const OFFICE_INFO = {
  brandName: "Adilson Lopes",
  professionalTitle: "Advogado Previdenciário",
  fullName: "Adilson Lopes — Advogado Previdenciário",
  oab: "OAB/RJ 205.789",
  specialtyLine: "BPC/LOAS · Aposentadorias · INSS",
  phoneDigits: "5522992918598",
  phoneFormatted: "(22) 99291-8598",
  instagramHandle: "@adv.adilsonlopes",
  instagramUrl: "https://www.instagram.com/adv.adilsonlopes/",
  addressStreet: "Rua Vinhosa, 628",
  addressCityState: "Itaperuna/RJ",
  addressPostal: "CEP 28300-000",
  addressFull: "Rua Vinhosa, 628 — Itaperuna/RJ — CEP 28300-000",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Rua+Vinhosa+628+Itaperuna+RJ+28300-000",
  serviceMode: "Presencial em Itaperuna/RJ e Atendimento Online",
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message.trim());
  return `https://wa.me/${OFFICE_INFO.phoneDigits}?text=${encoded}`;
}

export interface BpcReviewPoint {
  index: string;
  title: string;
  summary: string;
  detail: string;
}

export const BPC_REVIEW_POINTS: readonly BpcReviewPoint[] = [
  {
    index: "01",
    title: "O indeferimento administrativo não encerra a análise",
    summary:
      "Muitas negativas do INSS decorrem de documentação incompleta, divergência cadastral ou interpretação restritiva de requisitos legais.",
    detail:
      "Antes de desistir ou protocolar novo pedido sem critério, cabe examinar o motivo exato registrado na carta de indeferimento e no processo administrativo.",
  },
  {
    index: "02",
    title: "Revisão da perícia médica e da avaliação social",
    summary:
      "No BPC/LOAS para pessoa com deficiência, não basta o diagnóstico: avalia-se o impedimento de longo prazo em interação com barreiras sociais.",
    detail:
      "Laudos atualizados, receitas, relatórios multidisciplinares e exames coerentes são essenciais para demonstrar a realidade vivida pelo requerente.",
  },
  {
    index: "03",
    title: "Análise técnica do critério de renda e CadÚnico",
    summary:
      "O cálculo de renda per capita exige atenção à composição do grupo familiar e às despesas de saúde e cuidado previstas na legislação e jurisprudência.",
    detail:
      "A conferência do Cadastro Único atualizado evita bloqueios e negativas automáticas antes mesmo da avaliação de mérito do benefício.",
  },
];

export interface PracticeDossier {
  id: string;
  code: string;
  tabLabel: string;
  title: string;
  lead: string;
  situations: readonly string[];
  documents: readonly string[];
  whatsappMessage: string;
  ctaLabel: string;
}

export const PRACTICE_DOSSIERS: readonly PracticeDossier[] = [
  {
    id: "bpc-loas",
    code: "01",
    tabLabel: "BPC / LOAS",
    title: "Benefício de Prestação Continuada (Idoso e PcD)",
    lead: "Orientação e atuação administrativa ou judicial para pessoas idosas com 65 anos ou mais e pessoas com deficiência em situação de vulnerabilidade socioeconômica, inclusive em casos de benefício negado ou cessado.",
    situations: [
      "BPC/LOAS negado por renda familiar ou divergência no CadÚnico",
      "Indeferimento após perícia médica ou avaliação social do INSS",
      "Requerimento inicial para idosos (65+) e pessoas com deficiência",
      "Revisão de suspensão, bloqueio ou cessação do benefício",
    ],
    documents: [
      "Documentos pessoais (RG/CPF) e comprovante de residência atualizado",
      "Comprovante de inscrição e atualização do CadÚnico (CRAS)",
      "Carta de indeferimento ou extrato do processo administrativo (Meu INSS)",
      "Laudos, exames e receitas médicas recentes (quando aplicável)",
    ],
    whatsappMessage:
      "Olá, Dr. Adilson! Gostaria de orientação sobre BPC/LOAS (pedido ou revisão de negativa).",
    ctaLabel: "Conversar sobre BPC/LOAS",
  },
  {
    id: "aposentadorias",
    code: "02",
    tabLabel: "Aposentadorias",
    title: "Aposentadorias e Análise de Tempo de Contribuição",
    lead: "Exame técnico do histórico contributivo (CNIS) para identificar regras de transição aplicáveis, corrigir vínculos pendentes e avaliar o momento e a modalidade mais adequados ao segurado.",
    situations: [
      "Aposentadoria por idade urbana, rural ou híbrida",
      "Regras de transição pós-Reforma da Previdência",
      "Aposentadoria especial e reconhecimento de períodos diferenciados",
      "Correção de vínculos, salários e pendências no extrato CNIS",
    ],
    documents: [
      "Documento de identidade, CPF e comprovante de endereço",
      "Extrato previdenciário completo (CNIS) emitido no Meu INSS",
      "Carteiras de trabalho (CTPS) e carnês de contribuição (GPS)",
      "PPP, LTCAT ou comprovantes de atividade rural, se houver",
    ],
    whatsappMessage:
      "Olá, Dr. Adilson! Gostaria de analisar minha aposentadoria e meu tempo de contribuição.",
    ctaLabel: "Conversar sobre Aposentadoria",
  },
  {
    id: "beneficio-negado",
    code: "03",
    tabLabel: "Benefício Negado",
    title: "Análise de Negativas, Recursos e Ações contra o INSS",
    lead: "Quando um requerimento é indeferido, cortado ou fica sem resposta por prazo excessivo, é fundamental avaliar os fundamentos da decisão para definir entre recurso administrativo, novo pedido ou medida judicial.",
    situations: [
      "Carta de indeferimento com justificativa genérica ou inconsistente",
      "Cessação de benefício anteriormente concedido pelo INSS",
      "Demora prolongada na análise de requerimentos administrativos",
      "Divergência de valores na concessão e pedidos de revisão",
    ],
    documents: [
      "Comunicado de decisão ou carta de indeferimento do INSS",
      "Cópia integral do processo administrativo (se disponível)",
      "Documentos pessoais e número do protocolo/NB do pedido",
      "Provas complementares relacionadas ao motivo da negativa",
    ],
    whatsappMessage:
      "Olá, Dr. Adilson! Tive um benefício negado pelo INSS e gostaria de entender as possibilidades.",
    ctaLabel: "Analisar negativa do INSS",
  },
  {
    id: "auxilios-pensoes",
    code: "04",
    tabLabel: "Auxílios e Pensões",
    title: "Benefícios por Incapacidade e Pensão por Morte",
    lead: "Atuação técnica em pedidos e restabelecimentos de benefícios por incapacidade temporária ou permanente, além de demandas voltadas à proteção previdenciária de dependentes.",
    situations: [
      "Auxílio por incapacidade temporária (antigo auxílio-doença)",
      "Aposentadoria por incapacidade permanente (antiga invalidez)",
      "Auxílio-acidente e consequências de redução da capacidade laboral",
      "Pensão por morte e comprovação da qualidade de dependente",
    ],
    documents: [
      "Documentos pessoais do segurado e/ou dos dependentes",
      "Atestados, laudos com CID, exames e histórico de tratamento",
      "Extrato CNIS e comprovantes de vínculo ou contribuição",
      "Certidão de óbito e provas de dependência (no caso de pensão)",
    ],
    whatsappMessage:
      "Olá, Dr. Adilson! Gostaria de orientação sobre auxílio por incapacidade ou pensão por morte.",
    ctaLabel: "Conversar sobre Auxílio ou Pensão",
  },
];

export interface ProcessChapter {
  index: string;
  label: string;
  title: string;
  description: string;
  deliverable: string;
}

export const PROCESS_CHAPTERS: readonly ProcessChapter[] = [
  {
    index: "01",
    label: "Triagem",
    title: "Contato inicial e compreensão do histórico",
    description:
      "O atendimento começa com escuta direta pelo WhatsApp ou presencialmente em Itaperuna/RJ. Identificamos o tipo de benefício envolvido, se houve pedido anterior e a urgência da situação.",
    deliverable: "Direcionamento inicial sobre quais informações reunir.",
  },
  {
    index: "02",
    label: "Análise",
    title: "Exame documental, CNIS e motivo da decisão",
    description:
      "Conferimos documentos pessoais, CadÚnico, CNIS, laudos médicos e a íntegra do indeferimento administrativo, verificando inconsistências, prazos e enquadramento legal.",
    deliverable: "Avaliação técnica clara sobre caminhos e riscos reais.",
  },
  {
    index: "03",
    label: "Estratégia",
    title: "Condução administrativa ou judicial adequada",
    description:
      "Conforme o caso concreto, define-se a medida pertinente: regularização prévia, requerimento administrativo, recurso no Conselho de Recursos ou ação previdenciária.",
    deliverable: "Protocolo instruído com base documental consistente.",
  },
  {
    index: "04",
    label: "Acompanhamento",
    title: "Comunicação objetiva em cada movimentação",
    description:
      "Durante a tramitação, o segurado e seus familiares recebem atualizações acessíveis sobre perícias, prazos, exigências e decisões, sem linguagem hermética.",
    deliverable: "Transparência contínua até o desfecho do procedimento.",
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "faq-negativa-bpc",
    question: "O INSS negou meu BPC/LOAS. Posso pedir revisão ou entrar com ação?",
    answer:
      "Sim, é possível analisar a negativa para verificar se houve falha documental, erro na avaliação social/médica ou interpretação restritiva da renda familiar. Dependendo do caso, avalia-se recurso administrativo, novo pedido melhor instruído ou medida judicial — sempre com base na documentação real.",
  },
  {
    id: "faq-online",
    question: "Preciso morar em Itaperuna/RJ para ser atendido?",
    answer:
      "Não. Além do atendimento presencial na Rua Vinhosa, 628, em Itaperuna/RJ, o escritório realiza atendimento online estruturado pelo WhatsApp e envio digital de documentos, atendendo segurados e familiares com a mesma organização técnica.",
  },
  {
    id: "faq-cadunico",
    question: "Por que o CadÚnico precisa estar atualizado no BPC/LOAS?",
    answer:
      "O Cadastro Único é utilizado pelo INSS para conferir a composição familiar e a renda declarada. Dados desatualizados ou divergentes costumam gerar bloqueio ou indeferimento automático. Por isso, a conferência do cadastro no CRAS faz parte da análise inicial.",
  },
  {
    id: "faq-documentos-iniciais",
    question: "E se eu não tiver todos os documentos agora?",
    answer:
      "Não há problema para iniciar a conversa. No primeiro contato pelo WhatsApp, explicamos de forma simples quais documentos básicos já permitem fazer a leitura inicial do seu caso e como obter itens como o CNIS ou a carta de indeferimento pelo Meu INSS.",
  },
  {
    id: "faq-tempo",
    question: "Existe garantia de prazo ou de concessão do benefício?",
    answer:
      "Não. Em respeito à ética da advocacia (Provimento OAB 205/2021) e à realidade do INSS e do Judiciário, nenhum advogado pode prometer resultado garantido ou prazo fixo. O compromisso é com análise técnica cuidadosa, instrução documental completa e acompanhamento transparente.",
  },
  {
    id: "faq-como-agendar",
    question: "Como funciona o agendamento de atendimento?",
    answer:
      "Você pode enviar uma mensagem pelo WhatsApp (22) 99291-8598 informando brevemente se busca orientação sobre BPC/LOAS, aposentadoria, benefício negado ou outro benefício do INSS. Em seguida, retornamos com as possibilidades de atendimento presencial ou online.",
  },
];

export interface TriageOption {
  id: string;
  label: string;
  helper: string;
  message: string;
}

export const TRIAGE_OPTIONS: readonly TriageOption[] = [
  {
    id: "bpc-negado",
    label: "BPC/LOAS negado ou cessado",
    helper: "Análise do indeferimento, perícia, avaliação social ou renda.",
    message:
      "Olá, Dr. Adilson! Meu BPC/LOAS foi negado ou cessado pelo INSS e gostaria de entender as possibilidades de análise.",
  },
  {
    id: "bpc-novo",
    label: "Dar entrada no BPC/LOAS",
    helper: "Orientação para pessoa idosa (65+) ou pessoa com deficiência.",
    message:
      "Olá, Dr. Adilson! Gostaria de orientação sobre requisitos e documentos para solicitar o BPC/LOAS.",
  },
  {
    id: "aposentadoria",
    label: "Aposentadoria e CNIS",
    helper: "Análise de tempo de contribuição e regras aplicáveis.",
    message:
      "Olá, Dr. Adilson! Gostaria de verificar minha situação de aposentadoria e meu extrato CNIS.",
  },
  {
    id: "outro-inss",
    label: "Outro benefício ou negativa do INSS",
    helper: "Auxílio por incapacidade, pensão por morte ou recurso.",
    message:
      "Olá, Dr. Adilson! Preciso de orientação sobre um benefício do INSS e gostaria de agendar atendimento.",
  },
];
