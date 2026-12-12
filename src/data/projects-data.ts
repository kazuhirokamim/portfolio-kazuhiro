import type { ProjectItem } from "./types.ts";

const GITHUB = "https://github.com/kazuhirokamim";

export const PROJECTS = {
  subtitle: { pt: "Navegue pelos meus", en: "Browse my" },
  title: { pt: "Projetos em Destaque", en: "Featured Projects" },
  items: [
    {
      id: "fitgesty",
      title: "FitGesty",
      category: {
        pt: "SaaS Multi-Tenant de Gestão de Academias",
        en: "Multi-Tenant Gym Management SaaS",
      },
      badge: "UCDB",
      tags: ["Node.js", "JavaScript", "PostgreSQL / Supabase (RLS)", "JWT", "REST APIs"],
      metrics: [
        {
          value: "705",
          label: {
            pt: "testes automatizados na v2",
            en: "automated tests in v2",
          },
        },
        {
          value: "3",
          label: {
            pt: "perfis de acesso (superadmin, gestor e aluno)",
            en: "access roles (superadmin, manager, member)",
          },
        },
      ],
      description: {
        pt: "SaaS multi-tenant com servidor HTTP/REST em Node.js sem dependências externas e isolamento dos dados de cada academia com Row Level Security. Em produção no Render + Supabase.",
        en: "Multi-tenant SaaS with a zero-dependency Node.js HTTP/REST server and per-gym data isolation with Row Level Security. Running in production on Render + Supabase.",
      },
      highlights: [
        {
          pt: "Painel do dono da academia com as métricas do negócio: alunos e vencimentos de planos, indicadores financeiros (DRE), frequência pelo registro de acessos e funil de captação de novos alunos.",
          en: "Gym owner dashboard with business metrics: members and plan renewals, financial indicators (P&L), attendance from access logs, and the new-member acquisition funnel.",
        },
      ],
      note: {
        pt: "v2 publicada no GitHub: biometria WebAuthn, acessibilidade WCAG 2.1 AA e 705 testes automatizados.",
        en: "v2 published on GitHub: WebAuthn biometrics, WCAG 2.1 AA accessibility, and 705 automated tests.",
      },
      image: {
        src: "/projects/fitgesty.jpg",
        alt: {
          pt: "Página inicial da FitGesty: título 'Atraia mais alunos, elimine o churn e assuma o controle financeiro da sua academia', com acesso à demonstração e áreas de recepção, DRE, equipamentos e portal do aluno.",
          en: "FitGesty landing page: headline about attracting more members, reducing churn, and taking financial control of the gym, with sections for front desk, P&L, equipment, and the member portal.",
        },
      },
      links: [
        {
          kind: "github",
          label: { pt: "GitHub", en: "GitHub" },
          href: `${GITHUB}/FitGesty`,
        },
        {
          kind: "live",
          label: { pt: "Demo ao vivo", en: "Live demo" },
          href: "https://fitgesty-2.onrender.com/",
        },
      ],
    },
    {
      id: "neoindustria",
      title: "NeoIndústria",
      category: {
        pt: "Totem com o Robô Humanoide UBTECH Cruzr",
        en: "UBTECH Cruzr Humanoid Robot Kiosk",
      },
      badge: "SENAI / UCDB",
      tags: ["Google Apps Script", "Google Sheets", "JavaScript", "Android (Java)", "n8n", "LGPD"],
      metrics: [
        {
          value: "345",
          label: {
            pt: "testes automatizados (JavaScript e JUnit)",
            en: "automated tests (JavaScript and JUnit)",
          },
        },
        {
          value: "58",
          label: {
            pt: "cursos do catálogo do SENAI conectados",
            en: "SENAI catalog courses connected",
          },
        },
      ],
      description: {
        pt: "Pré-matrícula digital do SENAI em um totem com robô humanoide. Responsável pelo backend serverless em Google Apps Script: trava de concorrência, deduplicação em 24h, limite de requisições e exclusão automática dos dados em 90 dias (LGPD).",
        en: "SENAI digital pre-enrollment on a humanoid robot kiosk. Responsible for the serverless Google Apps Script backend: concurrency locking, 24h deduplication, rate limiting, and automatic 90-day data deletion (LGPD).",
      },
      highlights: [
        {
          pt: "Sistema web em JavaScript empacotado como APK Android e integrado ao Android 5.1 do robô, plataforma legada que exigiu JavaScript ES5 e funcionamento offline.",
          en: "JavaScript web system packaged as an Android APK and integrated with the robot's Android 5.1, a legacy platform that required ES5 JavaScript and offline operation.",
        },
        {
          pt: "Catálogo e pré-matrícula conectados aos fluxos de WhatsApp no n8n.",
          en: "Catalog and pre-enrollment connected to n8n WhatsApp workflows.",
        },
      ],
      note: {
        pt: "Projeto em equipe de 7 pessoas (SENAI / UCDB).",
        en: "Team project with 7 people (SENAI / UCDB).",
      },
      image: {
        src: "/projects/neoindustria.jpg",
        alt: {
          pt: "Banner da Pré-Matrícula Digital do SENAI NeoIndústria, com dois alunos de uniforme azul diante de um braço robótico e os três passos: escolher o curso, informar CPF e WhatsApp e confirmar.",
          en: "SENAI NeoIndústria digital pre-enrollment banner showing two students in blue uniforms beside a robotic arm and the three steps: choose a course, enter ID and WhatsApp, and confirm.",
        },
      },
      links: [
        {
          kind: "github",
          label: { pt: "GitHub", en: "GitHub" },
          href: `${GITHUB}/neoindustria-totem-cruzr-v2`,
        },
      ],
    },
    {
      id: "doc2fill",
      title: "Doc2Fill",
      category: {
        pt: "Extensão Chrome com Zero Retenção para Documentos Fiscais",
        en: "Zero-Retention Chrome Extension for Fiscal Documents",
      },
      badge: "Zero-Retention",
      tags: [
        "JavaScript",
        "Chrome Extension (MV3)",
        "Python",
        "Tesseract WASM",
        "ECDSA P-256 / HMAC-SHA256",
      ],
      metrics: [
        {
          value: "288",
          label: {
            pt: "testes automatizados (JavaScript e Python)",
            en: "automated tests (JavaScript and Python)",
          },
        },
        {
          value: "38",
          label: { pt: "ADRs documentando a arquitetura", en: "ADRs documenting the architecture" },
        },
      ],
      description: {
        pt: "Extensão que lê documentos fiscais com OCR local (sem enviar à nuvem) e preenche portais governamentais como AGU, SEI e SIAFI, com processamento em memória e zero retenção de dados (LGPD).",
        en: "Extension that reads fiscal documents with local OCR (nothing sent to the cloud) and autofills government portals such as AGU, SEI, and SIAFI, with in-memory processing and zero data retention (LGPD).",
      },
      highlights: [
        {
          pt: "Licenciamento offline com assinatura criptográfica; testes cobrindo vários layouts fiscais e chaves SEFAZ de 44 dígitos.",
          en: "Offline cryptographic licensing; tests covering multiple invoice layouts and 44-digit SEFAZ keys.",
        },
      ],
      image: {
        src: "/projects/doc2fill.jpg",
        alt: {
          pt: "Tela da extensão Doc2Fill: área para arrastar um documento (PDF, PNG ou JPEG) e formulário de conferência dos 8 campos, com o selo Zero Retenção no rodapé.",
          en: "Doc2Fill extension screen: a drop area for a document (PDF, PNG, or JPEG) and an 8-field review form, with the Zero Retention label in the footer.",
        },
      },
      links: [
        {
          kind: "pending",
          label: { pt: "Código em revisão", en: "Code under review" },
        },
      ],
    },
    {
      id: "clickspot",
      title: "ClickSpot",
      category: { pt: "PWA de Web NFC e QR Code", en: "Web NFC & QR Code PWA" },
      badge: "Web NFC",
      tags: ["React 19", "TypeScript", "Vite", "Web NFC", "Vitest"],
      metrics: [
        {
          value: "< 45 KB",
          label: { pt: "PWA ultraleve", en: "ultra-lightweight PWA" },
        },
        {
          value: "30/30",
          label: { pt: "testes passando", en: "tests passing" },
        },
      ],
      description: {
        pt: "PWA ultraleve de Web NFC e QR Code para atendimento de mesa sem atrito, com privacidade por design.",
        en: "Ultra-lightweight Web NFC and QR Code PWA for frictionless table service, with privacy by design.",
      },
      highlights: [],
      image: {
        src: "/projects/clickspot.jpg",
        alt: {
          pt: "Interface do ClickSpot no celular: cardápio digital, chamar garçom e pedir a conta para a mesa 04 de uma pizzaria, com dados de demonstração.",
          en: "ClickSpot interface on a phone: digital menu, call waiter, and request the bill for table 04 of a pizzeria, using demo data.",
        },
      },
      links: [
        {
          kind: "github",
          label: { pt: "GitHub", en: "GitHub" },
          href: `${GITHUB}/clickspot`,
        },
      ],
    },
  ] as ProjectItem[],
};
