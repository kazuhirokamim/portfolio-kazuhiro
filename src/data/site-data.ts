export type Language = "pt" | "en";

export interface ProjectItem {
  id: string;
  title: string;
  category: { pt: string; en: string };
  badge: string;
  tags: string[];
  metrics: { value: string; label: { pt: string; en: string } };
  description: { pt: string; en: string };
  repo?: string;
  live?: string;
}

export interface SkillGroup {
  title: { pt: string; en: string };
  skills: Array<{ name: string; level: { pt: string; en: string } }>;
}

export const SITE = {
  name: "Philip Kazuhiro",
  fullName: "Philip Kazuhiro Kamimura",
  email: "kazuhirokamim@gmail.com",
  phone: "+55 (67) 9 8186-1222",
  location: "Campo Grande, MS",
  linkedin: "https://www.linkedin.com/in/philip-kazuhiro-k-023225333/",
  github: "https://github.com/kazuhirokamim",
  cvLink: "#",
};

export const CONTENT = {
  nav: {
    about: { pt: "Sobre", en: "About" },
    experience: { pt: "Experiência", en: "Experience" },
    projects: { pt: "Projetos", en: "Projects" },
    contact: { pt: "Contato", en: "Contact" },
  },
  hero: {
    greeting: { pt: "Olá, sou o", en: "Hello, I'm" },
    role: {
      pt: "Engenheiro de Software",
      en: "Software Engineer",
    },
    subtitle: {
      pt: "Telemetria Web · Edge SDKs · Sistemas de Alta Confiabilidade",
      en: "Web Telemetry · Edge SDKs · High-Reliability Systems",
    },
    ctaCv: { pt: "Baixar CV", en: "Download CV" },
    ctaContact: { pt: "Contato", en: "Contact Info" },
  },
  about: {
    subtitle: { pt: "Saiba mais sobre mim", en: "Get to know more" },
    title: { pt: "Sobre Mim", en: "About Me" },
    cards: {
      experience: {
        title: { pt: "Experiência", en: "Experience" },
        role: { pt: "Pulsense & B2B SaaS", en: "Pulsense & B2B SaaS" },
        text: {
          pt: "+250.000 eventos de telemetria reconciliados na Edge, normalização semântica DataLayer VTEX e GA4 em tempo real.",
          en: "+250,000 telemetry events reconciled at the Edge, real-time semantic normalization of VTEX DataLayer and GA4.",
        },
      },
      education: {
        title: { pt: "Formação & Marcos", en: "Education & Milestones" },
        role: { pt: "Análise e Desenvolvimento", en: "Software Engineering" },
        text: {
          pt: "UCDB (conclusão 2026), intercâmbio acadêmico na Soka University of America (Califórnia) e Aprovado no Concurso Público da AGU (TI).",
          en: "UCDB (2026), academic exchange at Soka University of America (California), and AGU IT Public Competition Laureate.",
        },
      },
    },
    bio: {
      pt: "Desenvolvedor de Software focado em TypeScript, React e Node.js. Desenvolvo SDKs leves em JavaScript para execução na Edge, reconciliando divergências de disparos assíncronos e recuperando a visibilidade de carrinhos abandonados. No projeto Doc2Fill, arquitetei uma extensão com processamento efêmero em memória e zero retenção de dados sensíveis na nuvem em estrita conformidade com a LGPD, validada por mais de 200 testes automatizados.",
      en: "Software Engineer focused on TypeScript, React, and Node.js. I build lightweight Edge JavaScript SDKs reconciling asynchronous telemetry and restoring cart abandonment visibility. In Doc2Fill, architected a Zero-Retention browser extension with ephemeral memory processing in strict compliance with privacy regulations (LGPD), certified by 200+ automated tests.",
    },
  },
  experience: {
    subtitle: { pt: "Explore minhas", en: "Explore my" } as const,
    title: { pt: "Experiências & Habilidades", en: "Experience & Skills" } as const,
    groups: [
      {
        title: { pt: "Telemetria & Edge", en: "Telemetry & Edge" },
        skills: [
          { name: "JavaScript Edge SDK", level: { pt: "Avançado", en: "Advanced" } },
          { name: "DataLayer VTEX", level: { pt: "Produção", en: "Production" } },
          { name: "Google Analytics 4", level: { pt: "Especialista", en: "Specialist" } },
          { name: "Firebase RTDB", level: { pt: "Em tempo real", en: "Real-time" } },
          { name: "Reconciliação Assíncrona", level: { pt: "Avançado", en: "Advanced" } },
        ],
      },
      {
        title: { pt: "Frontend & Performance", en: "Frontend & Performance" },
        skills: [
          { name: "TypeScript", level: { pt: "Sólido", en: "Solid" } },
          { name: "React 18", level: { pt: "Avançado", en: "Advanced" } },
          { name: "Tailwind CSS", level: { pt: "Moderno", en: "Modern" } },
          { name: "Vite", level: { pt: "Produtivo", en: "Productive" } },
          { name: "Design System Próprio", level: { pt: "Modular", en: "Modular" } },
        ],
      },
      {
        title: { pt: "Backend & Compliance", en: "Backend & Compliance" },
        skills: [
          { name: "Node.js & Express", level: { pt: "APIs RESTful", en: "RESTful APIs" } },
          { name: "Python", level: { pt: "Pipelines", en: "Pipelines" } },
          { name: "Zero-Retention (LGPD)", level: { pt: "Arquitetura", en: "Architecture" } },
          { name: "HMAC-SHA256", level: { pt: "Criptografia", en: "Cryptography" } },
          { name: "Vitest & TDD", level: { pt: "+200 testes", en: "+200 tests" } },
        ],
      },
    ] as SkillGroup[],
  },
  projects: {
    subtitle: { pt: "Navegue pelos meus", en: "Browse my recent" },
    title: { pt: "Projetos em Destaque", en: "Featured Projects" },
    items: [
      {
        id: "pulsense",
        title: "Pulsense",
        category: { pt: "Telemetria Web & B2B SaaS", en: "Web Telemetry & B2B SaaS" },
        badge: "Production SaaS",
        tags: ["TypeScript", "Edge SDK", "Firebase RTDB", "VTEX"],
        metrics: {
          value: "+250.000",
          label: {
            pt: "eventos em tempo real reconciliados sem divergência",
            en: "real-time events reconciled without discrepancy",
          },
        },
        description: {
          pt: "SDK de normalização semântica na Edge para e-commerce. Reconcilia dados assíncronos de navegação e recupera funis de carrinhos abandonados.",
          en: "Edge semantic normalization SDK for e-commerce. Reconciles asynchronous telemetry and recovers abandoned cart visibility.",
        },
      },
      {
        id: "doc2fill",
        title: "Doc2Fill",
        category: { pt: "Extensão Web & Compliance", en: "Web Extension & Compliance" },
        badge: "Zero-Retention",
        tags: ["Manifest V3", "TypeScript", "LGPD", "HMAC-SHA256"],
        metrics: {
          value: "200+ Testes",
          label: {
            pt: "suíte automatizada com validação de layouts SEFAZ",
            en: "automated suite validating corporate fiscal layouts",
          },
        },
        description: {
          pt: "Extensão de navegador com processamento efêmero em memória e zero retenção de dados sensíveis para preenchimento em portais corporativos (AGU, SEI, SIAFI).",
          en: "Browser extension with ephemeral in-memory processing and zero cloud data retention for corporate and government portal automation.",
        },
        repo: "https://github.com/kazuhirokamim/doc2fill",
      },
      {
        id: "byte-burger",
        title: "byte.burger",
        category: { pt: "E-commerce & Delivery", en: "E-commerce & Delivery" },
        badge: "Design System",
        tags: ["React 18", "TypeScript", "Tailwind CSS", "Context API"],
        metrics: {
          value: "SPA Completa",
          label: {
            pt: "catálogo com filtros dinâmicos e carrinho reativo",
            en: "dynamic catalog with real-time reactive cart",
          },
        },
        description: {
          pt: "Plataforma de delivery gastronômico com design system modular próprio, carrinho de compras reativo e simulação interativa de checkout.",
          en: "Food delivery platform featuring a custom modular design system, reactive cart flow, and interactive checkout simulation.",
        },
        repo: "https://github.com/kazuhirokamim/byte.burger",
      },
      {
        id: "clickspot",
        title: "ClickSpot",
        category: { pt: "PWA & Hardware Leve", en: "PWA & Hardware Integration" },
        badge: "Web NFC",
        tags: ["PWA", "Web NFC API", "TypeScript", "Local-First"],
        metrics: {
          value: "Zero Instalação",
          label: {
            pt: "leitura física de tags NFC diretamente no browser",
            en: "instant physical NFC tag reading directly in browser",
          },
        },
        description: {
          pt: "Aplicação PWA com integração nativa à API Web NFC para interações físicas instantâneas sem necessidade de download em app stores.",
          en: "PWA application integrating the native Web NFC API for instant physical interactions with zero store install friction.",
        },
        repo: "https://github.com/kazuhirokamim",
      },
    ] as ProjectItem[],
  },
  contact: {
    subtitle: { pt: "Fale comigo", en: "Get in touch" },
    title: { pt: "Entre em Contato", en: "Contact Me" },
  },
  footer: {
    rights: { pt: "Todos os direitos reservados.", en: "All Rights Reserved." },
    madeBy: {
      pt: "Desenvolvido com precisão por",
      en: "Engineered with precision by",
    },
  },
};
