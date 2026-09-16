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
      title: "Software for work that", emphasis: "shouldn’t stay manual.",
      description: "I build web and desktop systems, automations and integrations for businesses that need their operations to work better.",
      stack: "Python · TypeScript · APIs · React · Next.js · PostgreSQL · Automation · Applied AI",
      talk: "LET'S TALK", email: "EMAIL ME", work: "VIEW WORK",
    },
    servicesTitle: "What I build",
    services: [
      ["Automation", "Python workflows, browser automation and repetitive operational processes."],
      ["Integrations", "APIs, webhooks, payments, WhatsApp and third-party services."],
      ["Business systems", "Internal tools, mini-CRMs, dashboards and operational software."],
      ["Applied AI", "Voice agents, AI-assisted workflows and practical business automation."],
    ],
    workTitle: "Selected work",
    projects: [
      {
        category: "DESKTOP + WEB", title: "UTMZAP", subtitle: "Lead Tracking & CRM",
        description: "Lead attribution and mini-CRM system for agencies, connecting campaign tracking, UTM data and WhatsApp into one operational flow.",
        highlights: ["Track campaign origin", "Preserve attribution before WhatsApp", "Follow leads in a mini-CRM"],
        stack: "Electron · React · TypeScript · Next.js · Supabase · PostgreSQL",
        alt: "Original UTMZAP project artwork showing the dashboard, campaign links and lead mini-CRM.",
      },
      {
        category: "AI VOICE OPERATIONS", title: "Sophie", subtitle: "TRJ Clean Service",
        description: "Inbound AI voice assistant built for a U.S. service business, handling calls, lead qualification, structured data collection and WhatsApp summaries.",
        highlights: ["Inbound voice automation", "Lead qualification", "Automatic WhatsApp summaries"],
        stack: "Vapi · APIs · Webhooks · Docker · Linux/VPS · WhatsApp",
        alt: "Real Sophie call recording and transcript for TRJ Clean Service, gathering cleaning service and property details.",
      },
      {
        category: "BROWSER AUTOMATION", title: "Remote browser automation", subtitle: "",
        description: "Remote browser automation system for recurring operational data collection across multiple agents and servers.",
        highlights: ["Playwright automation", "Scheduled remote runs", "Session recovery and monitoring"],
        stack: "Python · Playwright · Django · PostgreSQL · Linux", alt: "",
      },
    ],
    diagram: {
      label: "Architecture: scheduled runs, remote agents, browser sessions and collected data, with session recovery and monitoring.",
      steps: [["Schedule", "Remote runs"], ["Execute", "Linux agents"], ["Collect", "Browser sessions"], ["Store", "Operational data"]],
      caption: "Session recovery & monitoring",
    },
    approach: {
      title: "From problem", secondLine: "to working software.",
      description: "I usually start with the smallest version that solves the real operational problem, validate it in use, then improve reliability, integrations and documentation.",
      label: "How I work", steps: ["UNDERSTAND", "BUILD", "TEST", "SHIP", "IMPROVE"],
    },
    contact: {
      title: "Have something manual, disconnected or simply", emphasis: "not working well?",
      description: "Tell me what the operation looks like today. I can help figure out what is worth automating or turning into software.",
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
      title: "Software para processos que", emphasis: "não deveriam ser manuais.",
      description: "Desenvolvo sistemas web e desktop, automações e integrações para empresas que precisam organizar, conectar e automatizar suas operações.",
      stack: "Python · TypeScript · APIs · React · Next.js · PostgreSQL · Automação · IA aplicada",
      talk: "FALAR NO WHATSAPP", email: "ENVIAR E-MAIL", work: "VER PROJETOS",
    },
    servicesTitle: "O que eu desenvolvo",
    services: [
      ["Automação", "Fluxos em Python, automação de navegador e processos operacionais repetitivos."],
      ["Integrações", "APIs, webhooks, pagamentos, WhatsApp e serviços de terceiros."],
      ["Sistemas empresariais", "Ferramentas internas, mini-CRMs, dashboards e softwares operacionais."],
      ["IA aplicada", "Agentes de voz, fluxos assistidos por IA e automação aplicada a operações reais."],
    ],
    workTitle: "Projetos selecionados",
    projects: [
      {
        category: "DESKTOP + WEB", title: "UTMZAP", subtitle: "Rastreamento de Leads & CRM",
        description: "Sistema de atribuição de leads e mini-CRM para agências, conectando rastreamento de campanhas, dados UTM e WhatsApp em um único fluxo operacional.",
        highlights: ["Rastrear a origem das campanhas", "Preservar a atribuição antes do WhatsApp", "Acompanhar leads em um mini-CRM"],
        stack: "Electron · React · TypeScript · Next.js · Supabase · PostgreSQL",
        alt: "Arte original do UTMZAP mostrando o dashboard, os links de campanha e o mini-CRM de leads.",
      },
      {
        category: "OPERAÇÃO COM IA DE VOZ", title: "Sophie", subtitle: "TRJ Clean Service",
        description: "Assistente de voz com IA criada para uma empresa de serviços nos Estados Unidos, atendendo chamadas, qualificando leads, coletando dados estruturados e enviando resumos pelo WhatsApp.",
        highlights: ["Atendimento de voz automatizado", "Qualificação de leads", "Resumos automáticos no WhatsApp"],
        stack: "Vapi · APIs · Webhooks · Docker · Linux/VPS · WhatsApp",
        alt: "Gravação e transcrição reais de uma chamada da Sophie para a TRJ Clean Service, coletando informações sobre o imóvel e o serviço de limpeza.",
      },
      {
        category: "AUTOMAÇÃO DE NAVEGADOR", title: "Automação remota de navegador", subtitle: "",
        description: "Sistema de automação remota de navegador para coleta recorrente de dados operacionais utilizando múltiplos agentes e servidores.",
        highlights: ["Automação com Playwright", "Execuções remotas agendadas", "Recuperação de sessão e monitoramento"],
        stack: "Python · Playwright · Django · PostgreSQL · Linux", alt: "",
      },
    ],
    diagram: {
      label: "Arquitetura: execuções agendadas, agentes remotos, sessões do navegador e dados coletados, com recuperação de sessão e monitoramento.",
      steps: [["Agendar", "Execuções remotas"], ["Executar", "Agentes Linux"], ["Coletar", "Sessões do navegador"], ["Armazenar", "Dados operacionais"]],
      caption: "Recuperação de sessão & monitoramento",
    },
    approach: {
      title: "Do problema", secondLine: "ao software que funciona.",
      description: "Normalmente começo pela menor versão capaz de resolver o problema operacional real, valido no uso e depois evoluo confiabilidade, integrações e documentação.",
      label: "Como eu trabalho", steps: ["ENTENDER", "CONSTRUIR", "TESTAR", "ENTREGAR", "MELHORAR"],
    },
    contact: {
      title: "Tem algo manual, desconectado ou simplesmente", emphasis: "não funcionando bem?",
      description: "Me conte como sua operação funciona hoje. Posso ajudar a identificar o que vale automatizar ou transformar em software.",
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
