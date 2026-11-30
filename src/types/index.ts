export interface SocialLink {
  label: string;
  href: string;
}

export type SocialPlatform = "github" | "linkedin" | "telegram";

export interface SocialLinkConfig {
  name: string;
  href: string;
  platform: SocialPlatform;
}

/** Local path to an image served from public/. */
export interface ImageAsset {
  src: string;
  alt: string;
}

export interface Education {
  school: string;
  degree: string;
  field: string;
}

export interface Profile {
  name: string;
  brand: string;
  role: string;
  location: string;
  headline: string;
  summary: string;
  seoDescription?: string;
  education: Education;
  email?: string;
  photo?: ImageAsset;
  /** Optional cutout portrait with a transparent background for the layered hero visual. */
  transparentPhoto?: ImageAsset;
  socials: SocialLink[];
  resumePath: string;
  siteUrl: string;
}

export type SkillCategoryId = "backend" | "devops" | "database" | "frontend";

export interface SkillGroup {
  id: SkillCategoryId;
  title: string;
  skills: string[];
}

export type ProjectCategory = "Cloud & DevOps" | "Web Platform" | "Mobile App" | "System & Enterprise";

export interface ProjectLink {
  label: string;
  href: string;
}

export interface Project {
  slug: string;
  name: string;
  category: ProjectCategory;
  tagline: string;
  description: string;
  technologies: string[];
  links: ProjectLink[];
  repositoryUrl?: string;
}

export type ExperienceKind = "employment" | "learning";

export interface ExperienceItem {
  id: string;
  organization: string;
  organizationLogo?: ImageAsset;
  period: string;
  title: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
  kind: ExperienceKind;
  location?: string;
}

export interface AcademicRecord {
  id: string;
  institution: string;
  institutionLogo?: ImageAsset;
  degree: string;
  period: string;
  status: string;
  summary?: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  issueDate?: string;
  expirationDate?: string;
  credentialId?: string;
  verificationUrl?: string;
  certificateImage?: ImageAsset;
  viewUrl?: string;
}

export interface NavItem {
  label: string;
  href: string;
  sectionId: string;
}