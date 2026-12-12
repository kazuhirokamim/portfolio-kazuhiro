export type Language = "pt" | "en";

export interface Localized {
  pt: string;
  en: string;
}

export interface ProjectLink {
  kind: "github" | "live" | "case" | "pending";
  label: Localized;
  /** Ausente quando o código não é público (kind "pending"). */
  href?: string;
}

export interface ProjectImage {
  src: string;
  alt: Localized;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: Localized;
  badge: string;
  tags: string[];
  metrics: Array<{ value: string; label: Localized }>;
  description: Localized;
  highlights: Localized[];
  note?: Localized;
  image?: ProjectImage;
  links: ProjectLink[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: Localized;
  sector?: Localized;
  period: Localized;
  location?: Localized;
  bullets: Localized[];
  /** Link interno opcional (ex.: estudo de caso). */
  caseLink?: { href: string; label: Localized };
}

export interface SkillGroup {
  title: Localized;
  skills: { pt: string[]; en: string[] };
}

export interface MilestoneItem {
  id: string;
  title: Localized;
  detail: Localized;
  meta?: Localized;
}
