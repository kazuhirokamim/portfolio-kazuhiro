export interface CaseStudy {
  slug: string;
  n: string;
  read: string;
  headline: Array<{ text: string; bold?: boolean }>;
  tags: string[];
  insights: Array<{ value: string; label: string }>;
  live?: string;
  repo?: string;
  layout: "full" | "half";
}

export interface SkillItem {
  label: string;
  style:
    | "filled"
    | "outline"
    | "serif"
    | "dot"
    | "bold"
    | "rot-left"
    | "rot-right"
    | "circle-sm"
    | "circle-lg";
}

export interface TimelineRow {
  year: string;
  title: string;
  cta?: "live" | "repo" | "soon";
  href?: string;
  image?: string;
}

export const SITE = {
  name: "Philip Kazuhiro",
  fullName: "Philip Kazuhiro Kamimura",
  roleTitle: "Software Engineer",
  roleTag: "telemetry",
  location: "Campo Grande, MS",
  email: "kazuhirokamim@gmail.com",
  phone: "+55 (67) 9 8186-1222",
  linkedin: "https://www.linkedin.com/in/philip-kazuhiro",
  github: "https://github.com/kazuhirokamim",
  startYear: "2023",
  portraitAside: {
    badge: "Edge & Telemetria",
    text: "Telemetria & Edge SDKs: reconciliação de dados em tempo real, processamento efêmero e zero retenção de dados sensíveis.",
  },
};

export const SKILLS: SkillItem[] = [
  { label: "TypeScript", style: "filled" },
  { label: "React 18", style: "outline" },
  { label: "Node.js", style: "serif" },
  { label: "Tailwind CSS", style: "outline" },
  { label: "Chrome Extensions", style: "rot-left" },
  { label: "Firebase RTDB", style: "filled" },
  { label: "APIs RESTful", style: "circle-sm" },
  { label: "Vitest", style: "dot" },
  { label: "TDD", style: "bold" },
  { label: "Python", style: "rot-right" },
  { label: "VTEX & GA4", style: "circle-sm" },
  { label: "&", style: "circle-lg" },
];

export const CASES: CaseStudy[] = [
  {
    slug: "pulsense",
    n: "01",
    read: "Telemetria & SaaS",
    headline: [
      { text: "Pulsense", bold: true },
      { text: ": normalização semântica e telemetria na Edge reconciliando " },
      { text: "+250.000 eventos", bold: true },
      { text: " em tempo real" },
    ],
    tags: ["TYPESCRIPT", "EDGE SDK", "FIREBASE RTDB", "E-COMMERCE"],
    insights: [
      { value: "+250k", label: "eventos em tempo real reconciliados sem divergência de SKU" },
      { value: "02/2026", label: "reconciliação assíncrona entre DataLayer VTEX e GA4" },
    ],
    layout: "full",
  },
  {
    slug: "doc2fill",
    n: "02",
    read: "GovTech & Compliance",
    headline: [
      { text: "Doc2Fill", bold: true },
      { text: ": extensão web com " },
      { text: "Zero-Retention", bold: true },
      { text: " para automação de documentos fiscais" },
    ],
    tags: ["MANIFEST V3", "TYPESCRIPT", "LGPD", "HMAC-SHA256"],
    insights: [
      { value: "200+", label: "testes automatizados com validação SEFAZ e portais corporativos" },
      { value: "0 bytes", label: "retenção de dados sensíveis em conformidade estrita com LGPD" },
    ],
    repo: "https://github.com/kazuhirokamim/doc2fill",
    layout: "half",
  },
  {
    slug: "byte-burger",
    n: "03",
    read: "Gastronomia & E-commerce",
    headline: [
      { text: "byte.burger", bold: true },
      { text: ": plataforma de delivery com " },
      { text: "carrinho reativo e design system próprio", bold: true },
    ],
    tags: ["REACT 18", "TYPESCRIPT", "VITE", "TAILWIND CSS"],
    insights: [
      { value: "SPA", label: "jornada completa de compra, filtros dinâmicos e simulação de checkout" },
      { value: "Design System", label: "componentes modulares e micro-interações táteis" },
    ],
    repo: "https://github.com/kazuhirokamim/byte.burger",
    layout: "half",
  },
  {
    slug: "clickspot",
    n: "04",
    read: "Hardware Leve & PWA",
    headline: [
      { text: "ClickSpot", bold: true },
      { text: ": aplicação PWA com integração " },
      { text: "NFC física", bold: true },
      { text: " para acionamentos instantâneos" },
    ],
    tags: ["PWA", "WEB NFC", "TYPESCRIPT", "MOBILE"],
    insights: [
      { value: "Instantâneo", label: "leitura de tags NFC com resposta imediata e zero instalação" },
      { value: "Local-First", label: "arquitetura offline-first com sincronização em background" },
    ],
    repo: "https://github.com/kazuhirokamim",
    layout: "full",
  },
];

export const TIMELINE: TimelineRow[] = [
  {
    year: "2026 - Atual",
    title: "Pulsense — Telemetria de E-commerce & SDK Edge",
    cta: "soon",
  },
  {
    year: "2026",
    title: "Doc2Fill — Extensão Chrome com Zero-Retention",
    cta: "repo",
    href: "https://github.com/kazuhirokamim/doc2fill",
  },
  {
    year: "2026",
    title: "byte.burger — E-commerce & Delivery Gastronômico",
    cta: "repo",
    href: "https://github.com/kazuhirokamim/byte.burger",
  },
  {
    year: "2026",
    title: "ClickSpot — PWA & NFC Interaction App",
    cta: "repo",
    href: "https://github.com/kazuhirokamim",
  },
  {
    year: "2026",
    title: "Nexus Content Engine — Pipeline Multimídia em Python",
    cta: "repo",
    href: "https://github.com/kazuhirokamim",
  },
  {
    year: "2025 - 2026",
    title: "DPT Company (Vuou) — Gestão Interna & Dashboards de KPIs",
    cta: "soon",
  },
  {
    year: "2024",
    title: "Advocacia-Geral da União (AGU) — Aprovado no Concurso de TI",
    cta: "soon",
  },
];

export const NAV = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Timeline", href: "#timeline" },
  { label: "Contact", href: "#contact" },
];
