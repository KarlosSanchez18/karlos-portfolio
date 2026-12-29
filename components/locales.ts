const shared = {
  name: "Karlos Sanchez",
  projectRange: "01 — 03",
  stackLabel: "STACK",
  linkedin: "LinkedIn",
  github: "GitHub",
  linkedinButton: "LINKEDIN",
  githubButton: "GITHUB",
  languages: { pt: "PT", en: "EN" },
  languageNames: { pt: "Português (Brasil)", en: "English" },
  diagramStack: "Python / Playwright",
};

export const locales = {
  en: {
    ...shared,
    skip: "Skip to content", navigation: "Main navigation", language: "Language",
    workLink: "Selected work", contactLink: "Contact", back: "Back to top",
    hero: {
      label: "KARLOS SANCHEZ / SOFTWARE SYSTEMS & AUTOMATION",
      title: "Less manual work.", emphasis: "More control.",
      description: "Need to fix an integration, automate a repetitive task or build a new system? I develop practical solutions with a defined scope, testing and direct communication.",
      stack: "Python · TypeScript · APIs · React · Next.js · PostgreSQL · Automation · Applied AI",
      talk: "GET A QUOTE", email: "EMAIL ME", work: "VIEW WORK",
    },
    servicesTitle: "How I can help",
    services: [
      ["Fixes & integrations", "Troubleshoot existing software, connect APIs, webhooks and payment gateways, and configure deployments."],
      ["Process automation", "Automate data collection, reports and repetitive browser or spreadsheet tasks."],
      ["Business systems", "Build internal tools, dashboards and portals, starting with the features you actually need."],
      ["AI for customer service", "Integrate voice assistants and WhatsApp workflows to capture requests and organize follow-up."],
    ],
    workTitle: "Selected work",
    projects: [
      {
        category: "DESKTOP + WEB", title: "UTMZAP", subtitle: "Lead Tracking & CRM",
        description: "Agencies can view where leads came from and track them after they reach WhatsApp. The system combines campaign links, attribution and the CRM in one workflow.",
        highlights: ["Track campaign origin", "Preserve attribution before WhatsApp", "Follow leads in a mini-CRM"],
        stack: "Electron · React · TypeScript · Next.js · Supabase · PostgreSQL",
        alt: "Original UTMZAP project artwork showing the dashboard, campaign links and lead mini-CRM.",
      },
      {
        category: "AI VOICE OPERATIONS", title: "Sophie", subtitle: "TRJ Clean Service",
        description: "Built for a U.S. service business to collect customer requests by phone, organize the details and send summaries to the team through WhatsApp.",
        highlights: ["Inbound voice automation", "Lead qualification", "Automatic WhatsApp summaries"],
        stack: "Vapi · APIs · Webhooks · Docker · Linux/VPS · WhatsApp",
        alt: "Real Sophie call recording and transcript for TRJ Clean Service, gathering cleaning service and property details.",
      },
      {
        category: "BROWSER AUTOMATION", title: "Remote browser automation", subtitle: "",
        description: "A recurring data collection workflow that runs remotely, stores operational records and monitors sessions without someone having to repeat each browser task manually.",
        highlights: ["Playwright automation", "Scheduled remote runs", "Session recovery and monitoring"],
        stack: "Python · Playwright · Django · PostgreSQL · Linux", alt: "",
      },
    ],
    diagram: {
      label: "Architecture: scheduled runs, remote agents, browser sessions and collected data, with session recovery and monitoring.",
      steps: [["Schedule", "Remote runs"], ["Execute", "Linux agents"], ["Collect", "Browser sessions"], ["Store", "Operational data"]],
      caption: "Session recovery & monitoring",
    },
    additionalWork: {
      title: "Other completed projects",
      items: [
        ["Marketplace payment integration", "Plugin connecting WooCommerce, Dokan and Asaas to support split payments in a marketplace."],
        ["Area calculation and PDF reports", "Custom software for area calculations and generation of PDF documents."]
      ],
    },
    approach: {
      title: "From problem", secondLine: "to working software.",
      description: "I usually start with the smallest version that solves the real operational problem, validate it in use, then improve reliability, integrations and documentation.",
      label: "How I work", steps: ["UNDERSTAND", "BUILD", "TEST", "SHIP", "IMPROVE"],
    },
    contact: {
      title: "Have something manual, disconnected or simply", emphasis: "not working well?",
      description: "Tell me what you need, what tools you use today and your deadline. We can agree on the scope, timeline and price before starting.",
      talk: "START A CONVERSATION", email: "EMAIL ME",
      whatsappMessage: "Hi Karlos, I found your portfolio and I'd like to talk about a project.",
      subject: "Project inquiry",
      body: "Hi Karlos,\nI found your portfolio and I'd like to talk about a project.",
    },
  },
  pt: {
    ...shared,
    skip: "Pular para o conteúdo", navigation: "Navegação principal", language: "Idioma",
    workLink: "Projetos", contactLink: "Contato", back: "Voltar ao topo",
    hero: {
      label: "KARLOS SANCHEZ / SISTEMAS & AUTOMAÇÃO",
      title: "Menos trabalho manual.", emphasis: "Mais controle da operação.",
      description: "Precisa corrigir uma integração, automatizar uma tarefa repetitiva ou criar um sistema? Desenvolvo soluções com escopo definido, testes e contato direto comigo.",
      stack: "Python · TypeScript · APIs · React · Next.js · PostgreSQL · Automação · IA aplicada",
      talk: "PEDIR ORÇAMENTO", email: "ENVIAR E-MAIL", work: "VER PROJETOS",
    },
    servicesTitle: "Como posso ajudar",
    services: [
      ["Correções e integrações", "Corrijo falhas em sistemas existentes, integro APIs, webhooks e pagamentos e preparo implantações."],
      ["Automação de processos", "Automatizo coleta de dados, relatórios e tarefas repetitivas no navegador ou em planilhas."],
      ["Sistemas empresariais", "Desenvolvo ferramentas internas, painéis e portais, começando pelas funcionalidades necessárias."],
      ["IA no atendimento", "Integro assistentes de voz e fluxos de WhatsApp para registrar solicitações e organizar o atendimento."],
    ],
    workTitle: "Projetos selecionados",
    projects: [
      {
        category: "DESKTOP + WEB", title: "UTMZAP", subtitle: "Rastreamento de Leads & CRM",
        description: "Agências podem identificar a origem dos leads e acompanhá-los depois que chegam ao WhatsApp. O sistema reúne links de campanha, atribuição e CRM em um só fluxo.",
        highlights: ["Rastrear a origem das campanhas", "Preservar a atribuição antes do WhatsApp", "Acompanhar leads em um mini-CRM"],
        stack: "Electron · React · TypeScript · Next.js · Supabase · PostgreSQL",
        alt: "Arte original do UTMZAP mostrando o dashboard, os links de campanha e o mini-CRM de leads.",
      },
      {
        category: "OPERAÇÃO COM IA DE VOZ", title: "Sophie", subtitle: "TRJ Clean Service",
        description: "Desenvolvida para uma empresa de serviços nos Estados Unidos: atende chamadas, organiza as informações da solicitação e envia resumos à equipe pelo WhatsApp.",
        highlights: ["Atendimento de voz automatizado", "Qualificação de leads", "Resumos automáticos no WhatsApp"],
        stack: "Vapi · APIs · Webhooks · Docker · Linux/VPS · WhatsApp",
        alt: "Gravação e transcrição reais de uma chamada da Sophie para a TRJ Clean Service, coletando informações sobre o imóvel e o serviço de limpeza.",
      },
      {
        category: "AUTOMAÇÃO DE NAVEGADOR", title: "Automação remota de navegador", subtitle: "",
        description: "Fluxo recorrente que coleta dados remotamente, armazena registros e monitora sessões sem depender da repetição manual de cada tarefa no navegador.",
        highlights: ["Automação com Playwright", "Execuções remotas agendadas", "Recuperação de sessão e monitoramento"],
        stack: "Python · Playwright · Django · PostgreSQL · Linux", alt: "",
      },
    ],
    diagram: {
      label: "Arquitetura: execuções agendadas, agentes remotos, sessões do navegador e dados coletados, com recuperação de sessão e monitoramento.",
      steps: [["Agendar", "Execuções remotas"], ["Executar", "Agentes Linux"], ["Coletar", "Sessões do navegador"], ["Armazenar", "Dados operacionais"]],
      caption: "Recuperação de sessão & monitoramento",
    },
    additionalWork: {
      title: "Outros projetos concluídos",
      items: [
        ["Pagamentos em marketplace", "Plugin de integração entre WooCommerce, Dokan e Asaas para divisão de pagamentos no marketplace."],
        ["Cálculo de áreas e relatórios PDF", "Software personalizado para cálculo de áreas e geração de documentos em PDF."]
      ],
    },
    approach: {
      title: "Do problema", secondLine: "ao software que funciona.",
      description: "Normalmente começo pela menor versão capaz de resolver o problema operacional real, valido no uso e depois evoluo confiabilidade, integrações e documentação.",
      label: "Como eu trabalho", steps: ["ENTENDER", "CONSTRUIR", "TESTAR", "ENTREGAR", "MELHORAR"],
    },
    contact: {
      title: "Tem algo manual, desconectado ou simplesmente", emphasis: "não funcionando bem?",
      description: "Me conte o que precisa resolver, quais ferramentas usa hoje e seu prazo. Assim podemos definir escopo, prazo e orçamento antes de começar.",
      talk: "FALAR NO WHATSAPP", email: "ENVIAR E-MAIL",
      whatsappMessage: "Olá Karlos, encontrei seu portfólio e gostaria de conversar sobre um projeto.",
      subject: "Contato pelo portfólio",
      body: "Olá Karlos,\nEncontrei seu portfólio e gostaria de conversar sobre um projeto.",
    },
  },
};

export type Locale = keyof typeof locales;
export type Copy = typeof locales.en;
export const localeStorageKey = "karlos-portfolio-language";
