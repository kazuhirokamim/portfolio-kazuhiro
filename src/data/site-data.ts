import { EXPERIENCE, MILESTONES, SKILLS } from "./experience-data.ts";
import { PROJECTS } from "./projects-data.ts";

export type {
  Language,
  Localized,
  ProjectItem,
  ProjectLink,
  ProjectImage,
  ExperienceItem,
  SkillGroup,
  MilestoneItem,
} from "./types.ts";

export const SITE = {
  name: "Philip Kazuhiro",
  fullName: "Philip Kazuhiro Kamimura",
  email: "kazuhirokamim@gmail.com",
  location: "Campo Grande, MS",
  linkedin: "https://www.linkedin.com/in/philip-kazuhiro-k-023225333/",
  github: "https://github.com/kazuhirokamim",
  cv: {
    pt: "/cv/CV_Philip_Kazuhiro_PT.pdf",
    en: "/cv/CV_Philip_Kazuhiro_EN.pdf",
  },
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
      pt: "Desenvolvedor de Software",
      en: "Software Developer",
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
    bio: {
      pt: "Desenvolvedor de Software focado em TypeScript, React e Node.js. Desenvolvo SDKs leves em JavaScript para execução na Edge, reconciliando divergências de disparos assíncronos e recuperando a visibilidade de carrinhos abandonados. No projeto Doc2Fill, arquitetei uma extensão com processamento efêmero em memória e zero retenção de dados sensíveis na nuvem em estrita conformidade com a LGPD, validada por 288 testes automatizados.",
      en: "Software Developer focused on TypeScript, React, and Node.js. I build lightweight Edge JavaScript SDKs reconciling asynchronous telemetry and restoring cart abandonment visibility. In Doc2Fill, architected a Zero-Retention browser extension with ephemeral memory processing in strict compliance with privacy regulations (LGPD), validated by 288 automated tests.",
    },
    milestones: MILESTONES,
  },
  experience: EXPERIENCE,
  skills: SKILLS,
  projects: PROJECTS,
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
