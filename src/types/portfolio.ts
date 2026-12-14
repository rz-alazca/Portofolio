export type ProjectCategory = "Semua" | "Web App" | "UI/UX" | "API/Backend";

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
  icon: "github" | "linkedin" | "mail" | "phone" | "globe";
  isPlaceholder?: boolean;
}

export interface ProfileData {
  fullName: string;
  shortName: string;
  monogram: string;
  degree: string;
  role: string;
  availability: string;
  tagline: string;
  bio: string[];
  birthPlace: string;
  birthDate: string;
  age: string;
  gender: string;
  maritalStatus: string;
  religion: string;
  city: string;
  fullAddress: string;
  email: string;
  emailIsPlaceholder: boolean;
  phone: string;
  whatsappNumber: string;
  avatarUrl: string;
  cvPath: string;
  highlights: {
    label: string;
    value: string;
  }[];
  socials: SocialLink[];
}

export type SkillCategoryKey = "frontend" | "backend" | "tools";

export interface SkillItem {
  name: string;
  level: string;
  description: string;
}

export interface SkillCategory {
  key: SkillCategoryKey;
  label: string;
  summary: string;
  items: SkillItem[];
}

export interface ProjectItem {
  id: string;
  slug: string;
  title: string;
  category: Exclude<ProjectCategory, "Semua">;
  year: string;
  summary: string;
  problem: string;
  solution: string;
  impact: string[];
  techStack: string[];
  image: string;
  demoUrl?: string;
  repoUrl?: string;
  featured: boolean;
  isSample?: boolean;
}

export interface ExperienceItem {
  id: string;
  type: "experience" | "education";
  title: string;
  organization: string;
  location: string;
  period: string;
  description: string;
  highlights: string[];
  isSample?: boolean;
}
