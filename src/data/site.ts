// Dados leves (links, navegação, rodapé): Header e Footer importam só daqui, sem puxar projetos/experiência.

// Formato mínimo: parte local, um único @ e domínio com ponto, sem espaços nem caracteres que abrem parâmetros no mailto (? # & , ; < >). Não confirma que a caixa de entrada existe.
const CONTACT_EMAIL_FORMAT = /^[^\s@?#&,;<>]+@[^\s@?#&,;<>]+\.[^\s@?#&,;<>]+$/;

/** Remove espaços das pontas e devolve "" quando o valor não tem formato de e-mail. */
export function normalizeContactEmail(raw: string | undefined): string {
  const value = (raw ?? "").trim();
  return CONTACT_EMAIL_FORMAT.test(value) ? value : "";
}

export const SITE = {
  name: "Philip Kazuhiro",
  fullName: "Philip Kazuhiro Kamimura",
  // Vem de NEXT_PUBLIC_CONTACT_EMAIL (ver README), já normalizado. Vazio ou inválido = e-mail oculto no site.
  email: normalizeContactEmail(process.env.NEXT_PUBLIC_CONTACT_EMAIL),
  location: "Campo Grande, MS",
  linkedin: "https://www.linkedin.com/in/philip-kazuhiro/",
  github: "https://github.com/kazuhirokamim",
  cv: {
    pt: "/cv/CV_Philip_Kazuhiro_PT.pdf",
    en: "/cv/CV_Philip_Kazuhiro_EN.pdf",
  },
};

export const NAV = {
  about: { pt: "Sobre", en: "About" },
  experience: { pt: "Experiência", en: "Experience" },
  projects: { pt: "Projetos", en: "Projects" },
  contact: { pt: "Contato", en: "Contact" },
};

export const FOOTER = {
  rights: { pt: "Todos os direitos reservados.", en: "All Rights Reserved." },
  madeBy: {
    pt: "Desenvolvido com precisão por",
    en: "Engineered with precision by",
  },
};
