export type DomainCategory =
  | "ai-automation"
  | "full-stack"
  | "lampp-php"
  | "cloud-devops";

export interface DomainMeta {
  id: DomainCategory;
  label: string;
  shortLabel: string;
  description: string;
}

export interface Capability {
  id: DomainCategory;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
}

export interface Profile {
  fullName: string;
  shortName: string;
  role: string;
  company: string;
  companyUrl: string;
  headline: string;
  subheadline: string;
  shortBio: string;
  fullBio: string[];
  location: string;
  timezone: string;
  email: string;
  phone: string;
  website: string;
  availability: string;
  profileImage: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  resumeUrl: string;
  stats: {
    label: string;
    value: string;
  }[];
  capabilities: Capability[];
  education: {
    degree: string;
    institution: string;
    location: string;
    period: string;
    details: string;
  }[];
  certifications: {
    title: string;
    issuer: string;
    details: string;
  }[];
}

export interface SkillItem {
  name: string;
  logo?: string;
  level?: "Core" | "Production" | "Familiar";
}

export interface SkillGroup {
  id: string;
  category: string;
  description: string;
  skills: SkillItem[];
}

export interface RoleProgression {
  role: string;
  period: string;
  badge?: string;
  detail: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  type: "work" | "leadership";
  url: string;
  logo: string;
  logoWide?: boolean;
  location: string;
  startDate: string;
  endDate?: string | null;
  summary: string;
  progression?: RoleProgression[];
  highlights: string[];
  stack: string[];
}

export interface Project {
  slug: string;
  name: string;
  tagline: string;
  summary: string;
  category: DomainCategory;
  secondaryCategories?: DomainCategory[];
  featured: boolean;
  year: string;
  role: string;
  client: string;
  region?: string;
  stack: string[];
  metrics?: string[];
  highlights: string[];
  impact?: string[];
  architecture?: string;
  liveUrl?: string;
  repoUrl?: string;
  logo?: string;
  logoWide?: boolean;
  logoDarkBg?: boolean;
  coverImage?: string;
  coverFit?: "top" | "center" | "contain";
  bodyMarkdown?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  date: string;
  updatedAt?: string;
  tags: string[];
  category: DomainCategory;
  featured: boolean;
  isPublished: boolean;
  readTime: string;
  canonicalLink?: string;
  coverImage?: {
    src: string;
    alt: string;
  };
  author: {
    name: string;
    role: string;
    avatar: string;
    twitterUrl?: string;
  };
  content: string;
}

export interface TilResource {
  title: string;
  url: string;
}

export interface TilNote {
  slug: string;
  title: string;
  summary: string;
  category: string;
  tags: string[];
  difficulty: "beginner" | "intermediate" | "advanced";
  date: string;
  featured: boolean;
  isPublished: boolean;
  content: string;
  codeExample?: {
    code: string;
    language: string;
    filename?: string;
  };
  resources?: TilResource[];
}
