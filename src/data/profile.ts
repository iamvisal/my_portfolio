import type { Profile, SocialLinkConfig } from "@/types";

export const profile: Profile = {
  name: "Sor Visal",
  brand: "SOR VISAL",
  role: "DevOps Engineer",
  location: "Phnom Penh, Cambodia",
  headline: "DevOps Engineer",
  summary:
    "DevOps engineer with a backend development background. I care about secure, reliable and maintainable systems, with experience in CI/CD automation, Linux administration and Secure SDLC practices.",
  seoDescription:
    "Sor Visal, DevOps and Full Stack Engineer in Phnom Penh, Cambodia. Docker, Linux and CI/CD automation.",
  education: {
    school: "Asia Euro University (AEU)",
    degree: "Bachelor's Degree", // TODO: confirm your degree level
    field: "Computer Science",
  },
  // TODO: add your real contact details.
  email: undefined,
  photo: {
    src: "/images/viksalsor.png",
    alt: "Visalsor Profile",
  },

  transparentPhoto: {
    src: "/images/myboy.jpg",
    alt: "Visalsor Cartoon Profile",
  },
    socials: [
    // { label: "GitHub", href: "https://github.com/your-username" },
  ],
  // Served from public/resume/My CV.pdf (space URL-encoded).
  resumePath: "/resume/sor-visal-cv.pdf",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
};

export const socialLinks: SocialLinkConfig[] = [
  {
    name: "GitHub",
    href: "https://github.com/sorvisal",
    platform: "github",
  },
  // TODO: replace the placeholder URLs below with your real profiles.
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/YOUR-USERNAME/",
    platform: "linkedin",
  },
  {
    name: "Telegram",
    href: "https://t.me/YOUR-USERNAME",
    platform: "telegram",
  },
];