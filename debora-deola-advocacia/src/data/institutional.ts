export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface PracticeArea {
  number: string;
  title: string;
  description: string;
  focus: string;
  whatsappMessage: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface DifferentialItem {
  number: string;
  title: string;
  description: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface InstagramPostItem {
  number: string;
  category: string;
  titleBefore: string;
  titleHighlight: string;
  titleAfter: string;
  subtitle: string;
  summary: string;
  url: string;
}

const WHATSAPP_NUMBER = "5565992703911";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const SITE_CONFIG = {
  name: "Debora Deola",
  brandUpper: "DEBORA DEOLA",
  brandSubtitle: "ADVOCACIA · FAMÍLIA, SUCESSÕES & CÍVEL",
  role: "Advogada | Orientação Jurídica Clara e Humanizada",
  specialty: "Direito de Família, Sucessões e Direito Civil",
  location: "Mato Grosso | Atendimento Online",
  phoneDisplay: "(65) 99270-3911",
  whatsappNumber: WHATSAPP_NUMBER,
  whatsappRawUrl: "https://wa.me/5565992703911",
  whatsappUrl: buildWhatsAppUrl(
    "Olá, Dra. Debora! Vi seu site e gostaria de uma orientação jurídica."
  ),
  instagramUrl: "https://www.instagram.com/debora_deola.adv/",
  instagramHandle: "@debora_deola.adv",
  instagramUsername: "debora_deola.adv",
  siteUrl: "https://debora-deola-advocacia.vercel.app",
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: "Início", href: "#inicio", id: "inicio" },
  { label: "Sobre", href: "#sobre", id: "sobre" },
  { label: "Atuação", href: "#atuacao", id: "atuacao" },
  { label: "Como funciona", href: "#como-funciona", id: "como-funciona" },
  { label: "Publicações", href: "#instagram", id: "instagram" },
  { label: "Dúvidas frequentes", href: "#duvidas", id: "duvidas" },
  { label: "Contato", href: "#contato", id: "contato" },
];

export const HERO_CONTENT = {
  topBarLeft: "ADVOGADA · DIREITO DE FAMÍLIA, SUCESSÕES E CÍVEL",
  topBarRight: "MATO GROSSO · ATENDIMENTO ONLINE",
  headline: "Orientação jurídica clara e humanizada.",
  subheadline:
    "Escuta atenta, explicação sem juridiquês e condução técnica segura para decisões importantes envolvendo família, patrimônio e sucessões — em Mato Grosso e com atendimento online.",
  primaryCta: "Falar no WhatsApp",
  secondaryCta: "Conhecer a atuação",
  highlightValue: "MATO GROSSO & ATENDIMENTO JURÍDICO ONLINE.",
  photoCaptionName: "DEBORA DEOLA",
  photoCaptionRole: "ADVOGADA",
  photoIndex: "01 — ORIENTAÇÃO JURÍDICA CLARA E HUMANIZADA",
};

export const AUTHORITY_CONTENT = {
  eyebrowLeft: "01 / COMPROMISSO",
  eyebrowRight: "ESCUTA QUALIFICADA E SEGURANÇA JURÍDICA",
  headline: "CLAREZA PARA DECIDIR COM TRANQUILIDADE.",
  metricHighlight: "MT",
  metricMain: "& ONLINE",
  complement:
    "Atendimento jurídico próximo e acessível a partir de Mato Grosso, estruturado para orientar você com agilidade pelo WhatsApp, reuniões remotas e acompanhamento transparente em cartório ou na Justiça.",
  pillars: [
    "Direito de Família",
    "Inventário & Sucessões",
    "Direito Civil",
  ],
};

export const ABOUT_CONTENT = {
  eyebrowLeft: "02 / SOBRE",
  eyebrowRight: "ORIENTAÇÃO CLARA E HUMANIZADA",
  headlineMain: "DIREITO EXPLICADO COM CLAREZA,",
  headlineMuted: "CONDUZIDO COM SENSIBILIDADE E RIGOR TÉCNICO.",
  paragraphs: [
    "Questões jurídicas que envolvem família, filhos, partilha de bens e herança exigem mais do que conhecimento técnico da lei: pedem escuta cuidadosa, serenidade e comunicação transparente em cada etapa.",
    "Debora Deola atua oferecendo orientação jurídica clara e humanizada em Mato Grosso e por atendimento online, traduzindo cenários legais — extrajudiciais em cartório ou judiciais — em caminhos compreensíveis para evitar decisões precipitadas.",
  ],
  ctaLabel: "Agendar orientação pelo WhatsApp",
  ctaMessage:
    "Olá, Dra. Debora! Conheci seu portfólio e gostaria de conversar sobre o meu caso.",
};

export const PRACTICE_AREAS: PracticeArea[] = [
  {
    number: "01",
    title: "Divórcio Consensual, Litigioso e em Cartório",
    description:
      "Condução jurídica completa para dissolução do casamento por escritura pública em cartório — inclusive nas hipóteses admitidas pela Resolução CNJ 571/2024 — ou pela via judicial, mesmo quando não há concordância do outro cônjuge.",
    focus: "Direito de Família",
    whatsappMessage:
      "Olá, Dra. Debora! Vi seu site e gostaria de orientação jurídica sobre Divórcio.",
  },
  {
    number: "02",
    title: "Pensão Alimentícia, Revisão e Exoneração",
    description:
      "Assessoria técnica para fixação, revisão de valores, execução de alimentos e ação judicial de exoneração após a maioridade (Súmula 358 do STJ), protegendo direitos e evitando riscos por interrupção informal.",
    focus: "Direito de Família · Alimentos",
    whatsappMessage:
      "Olá, Dra. Debora! Vi seu site e gostaria de orientação sobre Pensão Alimentícia / Exoneração.",
  },
  {
    number: "03",
    title: "Guarda, Convivência Familiar e Partilha de Bens",
    description:
      "Estruturação equilibrada de acordos ou ações de guarda, regime de convivência com os filhos, reconhecimento e dissolução de união estável e divisão justa do patrimônio familiar.",
    focus: "Proteção Familiar",
    whatsappMessage:
      "Olá, Dra. Debora! Vi seu site e gostaria de orientação sobre Guarda, Convivência ou Partilha de Bens.",
  },
  {
    number: "04",
    title: "Inventário Extrajudicial em Cartório e Judicial",
    description:
      "Acompanhamento completo de inventários em cartório — inclusive em casos com herdeiros menores ou testamento quando preenchidos os requisitos legais — e inventários judiciais, com atenção ao prazo legal e ao ITCMD.",
    focus: "Sucessões · Inventário",
    whatsappMessage:
      "Olá, Dra. Debora! Vi seu site e gostaria de orientação jurídica sobre Inventário.",
  },
  {
    number: "05",
    title: "Partilha de Herança e Planejamento Sucessório",
    description:
      "Orientação estratégica para organizar a transmissão patrimonial com segurança jurídica, prevenindo conflitos entre herdeiros e preservando o cuidado com quem fica.",
    focus: "Direito Sucessório",
    whatsappMessage:
      "Olá, Dra. Debora! Vi seu site e gostaria de orientação sobre Herança e Planejamento Sucessório.",
  },
  {
    number: "06",
    title: "Consultoria Preventiva e Direito Civil",
    description:
      "Análise criteriosa de documentos, contratos, notificações e relações civis patrimoniais, oferecendo parecer objetivo sobre direitos, riscos e medidas cabíveis antes de qualquer tomada de decisão.",
    focus: "Direito Civil",
    whatsappMessage:
      "Olá, Dra. Debora! Vi seu site e gostaria de uma consultoria em Direito Civil.",
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Primeiro contato",
    description:
      "Você entra em contato pelo WhatsApp relatando brevemente sua dúvida ou situação jurídica, de onde estiver.",
  },
  {
    step: "02",
    title: "Escuta acolhedora",
    description:
      "Realizamos o atendimento inicial com sigilo, empatia e atenção à história real da sua família ou patrimônio.",
  },
  {
    step: "03",
    title: "Análise documental",
    description:
      "Avaliamos os documentos e verificamos a viabilidade de solução mais ágil em cartório ou a medida judicial adequada.",
  },
  {
    step: "04",
    title: "Orientação clara",
    description:
      "Você recebe explicações diretas e sem termos complicados sobre seus direitos, prazos legais e próximos passos.",
  },
];

export const DIFFERENTIALS_CONTENT = {
  eyebrowLeft: "05 / DIFERENCIAIS",
  eyebrowRight: "COMO CADA CASO É CONDUZIDO",
  headline: "ACOLHIMENTO HUMANO ALIADO À PRECISÃO JURÍDICA.",
  intro:
    "Cada família e cada patrimônio possuem uma história única. O atendimento é estruturado para oferecer clareza, respeito e segurança técnica do início ao fim.",
  items: [
    {
      number: "01",
      title: "Comunicação clara e sem juridiquês",
      description:
        "Tradução acessível de leis, prazos e decisões para que você compreenda exatamente seus direitos e tome decisões conscientes.",
    },
    {
      number: "02",
      title: "Atendimento verdadeiramente humanizado",
      description:
        "Escuta sensível e respeitosa em momentos delicados como separações, guarda de filhos e sucessão familiar.",
    },
    {
      number: "03",
      title: "Olhar atento às vias extrajudiciais em cartório",
      description:
        "Sempre que houver consenso e amparo nas normas atuais do CNJ, priorizamos soluções em cartório que reduzem anos de espera.",
    },
    {
      number: "04",
      title: "Atendimento online ágil e presença em Mato Grosso",
      description:
        "Comodidade para realizar consultas, enviar documentos e acompanhar seu caso diretamente pelo celular ou computador.",
    },
    {
      number: "05",
      title: "Análise individualizada e atualizada",
      description:
        "Estudo minucioso de cada caso à luz das alterações recentes do CNJ e da jurisprudência atualizada do STJ e do STF.",
    },
  ] satisfies DifferentialItem[],
};

export const INSTAGRAM_POSTS: InstagramPostItem[] = [
  {
    number: "01 / 03",
    category: "SUCESSÕES · INVENTÁRIO",
    titleBefore: "Inventário em cartório com ",
    titleHighlight: "herdeiro menor",
    titleAfter: ": o que mudou desde 2024",
    subtitle:
      "Uma regra nova que pode encurtar anos de espera para muitas famílias.",
    summary:
      "Com a Resolução CNJ 571/2024, o inventário extrajudicial por escritura pública passou a ser possível mesmo havendo herdeiro menor ou testamento, desde que haja consenso, acompanhamento de advogado e concordância do Ministério Público.",
    url: "https://www.instagram.com/debora_deola.adv/p/Dgh7NIjEeCY/",
  },
  {
    number: "02 / 03",
    category: "DIREITO DE FAMÍLIA · ALIMENTOS",
    titleBefore: "O filho fez 18 anos: por que a ",
    titleHighlight: "pensão",
    titleAfter: " não acaba sozinha",
    subtitle:
      "Parar de pagar por conta própria é um dos erros mais caros do Direito de Família.",
    summary:
      "Pela Súmula 358 do STJ, a maioridade não encerra automaticamente a obrigação alimentar. O encerramento exige decisão judicial em ação de exoneração de alimentos, evitando cobrança acumulada e risco de prisão civil.",
    url: "https://www.instagram.com/debora_deola.adv/p/Dgh7DVTkcVs/",
  },
  {
    number: "03 / 03",
    category: "DIREITO DE FAMÍLIA · DIVÓRCIO",
    titleBefore: "O divórcio não depende do ",
    titleHighlight: "“sim”",
    titleAfter: " do outro: o que a lei garante",
    subtitle:
      "Recusa em assinar atrasa a conversa, mas não impede o fim do casamento.",
    summary:
      "Desde a Emenda Constitucional 66/2010 — reforçada pelo STF no Tema 1.053 — basta a vontade de um dos cônjuges para o divórcio, enquanto partilha, guarda e pensão seguem pela via consensual ou judicial.",
    url: "https://www.instagram.com/debora_deola.adv/p/Dgh6wJNEXuM/",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question:
      "O outro cônjuge não quer assinar o divórcio. Isso impede a separação?",
    answer:
      "Não. Desde a Emenda Constitucional 66/2010 — entendimento reafirmado pelo STF — o divórcio é um direito potestativo: basta a vontade de um dos cônjuges para encerrar o vínculo do casamento. A ausência de acordo faz com que questões como partilha de bens, guarda e pensão sejam decididas pelo juiz, mas não impede o divórcio.",
  },
  {
    question:
      "É possível fazer inventário em cartório mesmo com herdeiro menor ou testamento?",
    answer:
      "Sim, desde agosto de 2024, com a Resolução CNJ 571/2024, tornou-se possível realizar o inventário por escritura pública em cartório mesmo quando há herdeiro menor ou testamento, desde que todos os herdeiros estejam de acordo, haja acompanhamento por advogado, manifestação favorável do Ministério Público (protegendo a quota ideal do menor) e autorização judicial prévia no caso de testamento.",
  },
  {
    question:
      "Meu filho completou 18 anos. Posso parar de pagar a pensão automaticamente?",
    answer:
      "Não é recomendável parar de pagar por conta própria. Conforme a Súmula 358 do STJ, a maioridade não extingue a pensão automaticamente: é indispensável ingressar com ação de exoneração de alimentos para que o juiz avalie se ainda há necessidade (como curso universitário). Sem decisão judicial, as parcelas continuam devidas e podem gerar execução.",
  },
  {
    question: "Como funciona o atendimento jurídico online?",
    answer:
      "Todo o atendimento pode ser realizado à distância com total validade e segurança jurídica: você inicia a conversa pelo WhatsApp (65) 99270-3911, agendamos a consulta por chamada ou vídeo conforme sua preferência, analisamos os documentos digitalmente e conduzimos procedimentos em cartório digital (e-Notariado) ou processos judiciais eletrônicos.",
  },
  {
    question: "Existe prazo legal para abrir o inventário após o falecimento?",
    answer:
      "Sim. O artigo 611 do Código de Processo Civil estabelece o prazo de até 2 meses a contar do falecimento para a abertura do inventário. A atenção a esse prazo é fundamental porque o atraso pode gerar multa sobre o imposto de transmissão (ITCMD), conforme a legislação estadual aplicável.",
  },
  {
    question: "Quais documentos preciso ter em mãos no primeiro contato?",
    answer:
      "Para a primeira conversa não é necessário reunir toda a documentação de imediato. Basta relatar sua situação pelo WhatsApp e, a partir dessa triagem inicial, indicamos de forma organizada apenas os documentos essenciais para analisar seu caso com precisão.",
  },
];

export const FINAL_CTA_CONTENT = {
  eyebrow: "08 / ESSÊNCIA",
  quote:
    "Entender os seus direitos com clareza ajuda a tomar decisões com mais calma e segurança.",
  signature: "DEBORA DEOLA · ADVOGADA",
  contactEyebrow: "09 / CONTATO",
  contactSubEyebrow: "MATO GROSSO & ATENDIMENTO ONLINE",
  contactHeadline: "VAMOS CONVERSAR?",
  text: "Entre em contato pelo WhatsApp para explicar sua situação e receber uma orientação jurídica clara, ética e humanizada.",
  buttonLabel: "Falar com a Dra. Debora no WhatsApp",
};

export const LEGAL_DISCLAIMER =
  "Aviso institucional: Este site possui caráter exclusivamente informativo e institucional, em estrita conformidade com o Código de Ética e Disciplina da OAB (Provimento nº 205/2021). Nenhuma informação aqui publicada substitui consulta jurídica formal nem constitui promessa de resultado.";
