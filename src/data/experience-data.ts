import type { ExperienceItem, MilestoneItem, SkillGroup } from "./types.ts";

export const EXPERIENCE = {
  subtitle: { pt: "Minha trajetória", en: "My background" },
  title: { pt: "Experiência", en: "Experience" },
  items: [
    {
      id: "pulsense",
      company: "Pulsense",
      role: {
        pt: "Desenvolvedor Full Stack e Telemetria Web",
        en: "Full Stack Developer, Web Telemetry",
      },
      sector: { pt: "B2B SaaS / E-commerce", en: "B2B SaaS / E-commerce" },
      period: { pt: "set/2026 – atual", en: "Sep 2026 – Present" },
      location: { pt: "remoto", en: "Remote" },
      bullets: [
        {
          pt: "Desenvolve e otimiza camadas de normalização semântica em SDK JavaScript (Edge) que reconcilia eventos de navegação e de e-commerce (DataLayer VTEX e GA4), tratando divergências de SKU e disparos assíncronos.",
          en: "Develop and optimize semantic normalization layers in an Edge JavaScript SDK that reconciles browsing and e-commerce events (VTEX DataLayer and GA4), handling SKU mismatches and asynchronous event firing.",
        },
        {
          pt: "Analisou e processou eventos de telemetria em tempo real no Firebase RTDB, eliminando discrepâncias no funil de conversão e recuperando a visibilidade de carrinhos abandonados.",
          en: "Analyzed and processed real-time telemetry events in Firebase RTDB, eliminating conversion funnel discrepancies and restoring visibility into abandoned carts.",
        },
        {
          pt: "Construiu interfaces administrativas e dashboards de métricas em React/Next.js e Tailwind CSS para gestores de lojas virtuais, com foco em clareza dos dados e apoio a decisões de faturamento.",
          en: "Built admin interfaces and metrics dashboards in React/Next.js and Tailwind CSS for online store managers, focused on data clarity and revenue decision support.",
        },
        {
          pt: "Projetou e implementou o motor interno de prospecção e diagnóstico de e-commerces (Node.js, Playwright Headless, streaming SSE e 12 checks determinísticos de fricção mobile), que gera laudos comerciais automatizados.",
          en: "Designed and implemented the internal e-commerce prospecting and diagnostics engine (Node.js, Playwright Headless, SSE streaming, and 12 deterministic mobile friction checks) that generates automated audit reports.",
        },
      ],
      caseLink: {
        href: "/case/motor-comercial",
        label: { pt: "Ver estudo de caso do motor", en: "Read the engine case study" },
      },
    },
    {
      id: "dpt",
      company: "DPT Company (Vuou)",
      role: {
        pt: "Estagiário em Operações e Tecnologia",
        en: "Operations and Technology Intern",
      },
      period: { pt: "nov/2025 – mar/2026", en: "Nov 2025 – Mar 2026" },
      bullets: [
        {
          pt: "Participou do desenvolvimento inicial de sistema web interno em JavaScript e Node.js para gestão de clientes, demandas e controle financeiro.",
          en: "Took part in the initial development of an internal web system in JavaScript and Node.js for client management, task tracking, and financial control.",
        },
        {
          pt: "Levantou requisitos com a área operacional, definiu regras de negócio e padronizou processos internos.",
          en: "Gathered requirements with the operations team, defined business rules, and standardized internal processes.",
        },
        {
          pt: "Apoiou a automação de rotinas e documentou processos em SOPs, fluxos e checklists.",
          en: "Supported the automation of operational routines and documented processes through SOPs, flowcharts, and checklists.",
        },
      ],
    },
  ] as ExperienceItem[],
  earlier: {
    label: { pt: "Experiências anteriores", en: "Earlier experience" },
    text: {
      pt: "Assistence Informática, estágio em suporte técnico, hardware e redes (ago/2025 – out/2025) · Exército Brasileiro, apoio administrativo e controle documental (mar/2022 – fev/2023).",
      en: "Assistence Informática, IT support intern: hardware and networks (Aug 2025 – Oct 2025) · Brazilian Army, administrative support and document control (Mar 2022 – Feb 2023).",
    },
  },
};

export const SKILLS = {
  subtitle: { pt: "Tecnologias que uso", en: "Technologies I use" },
  title: { pt: "Habilidades", en: "Skills" },
  groups: [
    {
      title: { pt: "Linguagens", en: "Languages" },
      skills: {
        pt: ["TypeScript", "JavaScript", "Python", "SQL", "HTML", "CSS"],
        en: ["TypeScript", "JavaScript", "Python", "SQL", "HTML", "CSS"],
      },
    },
    {
      title: { pt: "Frontend", en: "Frontend" },
      skills: {
        pt: ["React", "Next.js", "Tailwind CSS", "Vite", "Extensões Chrome (Manifest V3)", "PWA"],
        en: ["React", "Next.js", "Tailwind CSS", "Vite", "Chrome Extensions (Manifest V3)", "PWA"],
      },
    },
    {
      title: { pt: "Backend e dados", en: "Backend & Data" },
      skills: {
        pt: [
          "Node.js",
          "Express",
          "APIs REST",
          "Webhooks",
          "SSE",
          "Google Apps Script",
          "PostgreSQL (Supabase com RLS)",
          "Firebase (RTDB e Firestore)",
          "n8n",
        ],
        en: [
          "Node.js",
          "Express",
          "REST APIs",
          "Webhooks",
          "SSE",
          "Google Apps Script",
          "PostgreSQL (Supabase RLS)",
          "Firebase (RTDB, Firestore)",
          "n8n",
        ],
      },
    },
    {
      title: { pt: "Qualidade e ferramentas", en: "Quality & Tools" },
      skills: {
        pt: ["TDD", "Vitest", "Jest", "Playwright", "Node Test Runner", "JWT", "LGPD", "Git e GitHub"],
        en: ["TDD", "Vitest", "Jest", "Playwright", "Node Test Runner", "JWT", "LGPD", "Git, GitHub"],
      },
    },
  ] as SkillGroup[],
};

export const MILESTONES = {
  title: { pt: "Formação & Marcos", en: "Education & Milestones" },
  items: [
    {
      id: "ucdb",
      title: {
        pt: "UCDB — Formação em Análise e Desenvolvimento de Sistemas",
        en: "UCDB — Degree in Systems Analysis and Development",
      },
      detail: {
        pt: "Universidade Católica Dom Bosco · Conclusão em 2026",
        en: "Universidade Católica Dom Bosco · Completed in 2026",
      },
    },
    {
      id: "soka",
      title: {
        pt: "SUA — Intercâmbio Acadêmico",
        en: "SUA — Academic Exchange",
      },
      detail: {
        pt: "Soka University of America, Califórnia, 2019",
        en: "Soka University of America, California, 2019",
      },
    },
    {
      id: "agu",
      title: {
        pt: "Concurso Público de Estagiário de TI — AGU",
        en: "IT Intern Public Exam — AGU",
      },
      detail: {
        pt: "Aprovado na Advocacia-Geral da União · 2024",
        en: "Approved at the Brazilian Attorney General's Office (AGU) · 2024",
      },
    },
    {
      id: "alura",
      title: { pt: "Alura — cursos e formações", en: "Alura — courses and tracks" },
      detail: {
        pt: "Concluídos: JavaScript, Git e GitHub, Python e lógica de programação. Em andamento: Formação em Python e Fundamentos de IA.",
        en: "Completed: JavaScript, Git and GitHub, Python, and programming logic. In progress: Python and AI Fundamentals track.",
      },
    },
  ] as MilestoneItem[],
};
