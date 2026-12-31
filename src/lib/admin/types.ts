export type ProjectStatus = "Live" | "In Progress" | "Archived";
export type CertificateLevel = "Professional" | "Associate" | "Specialization" | "Course";
export type Proficiency = "Expert" | "Advanced" | "Intermediate" | "Learning";

export interface Project {
  id?: string;
  slug: string;
  title: string;
  tagline: string;
  description: string;
  year: string | number;
  role: string;
  status: ProjectStatus;
  tags: string[];
  stack: string[];
  liveUrl?: string;
  githubUrl?: string;
  highlights: string[];
  accent: string;
  accentHex: string;
  index: string | number;
  indexOrder: number;
  images: string[];
  updatedAt?: unknown;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  issuerLogo?: string;
  date: string;
  expiry?: string;
  credentialId?: string;
  verifyUrl?: string;
  level: CertificateLevel;
  skills: string[];
  featured: boolean;
  order: number;
  updatedAt?: unknown;
}

export interface TechItem {
  name: string;
  icon: string;
  proficiency: Proficiency;
  years: number;
  note?: string;
}

export interface TechCategory {
  id: string;
  label: string;
  description: string;
  order: number;
  items: TechItem[];
  updatedAt?: unknown;
}

export interface StatusCard {
  label: string;
  title: string;
  description: string;
}

export interface ContactMethod {
  id: string;
  label: string;
  value: string;
  href: string;
  icon: string;
  cta: string;
}

export interface Contact {
  methods: ContactMethod[];
  meta: {
    availabilityLabel: string;
    availabilityNote: string;
    responseTime: string;
    headline: string;
    subline: string;
  };
}

export interface FooterLink {
  label: string;
  href: string;
}

export interface Footer {
  columns: { heading: string; links: FooterLink[] }[];
  meta: { tagline: string; copyright: string; statusLabel: string; madeWith: string };
}

export interface SiteConfig {
  status_card: StatusCard;
  contact: Contact;
  footer: Footer;
}

export type Section = "overview" | "projects" | "certificates" | "tech" | "site";
