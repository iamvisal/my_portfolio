import type { ExperienceItem } from "@/types";

/**
 * Only information supplied by the profile owner is included here.
 * Optional fields such as logos and exact dates can be added when available.
 */
export const experience: ExperienceItem[] = [
    {
    id: "assistant-software-database",
    organization: "Software Development and Database Management Office at AEU",
    organizationLogo: {
      src: "/images/organizations/aeu-logo.png",
      alt: "Asia Euro University (AEU) logo",
    },
    period: "2025 – 2026", // TODO: replace with your real dates, e.g. "2023 – Present"
    title: "Junior Developer",
    description:
      "Supported software development and database management, building and maintaining web, mobile and API-based systems for university operations.",
    responsibilities: [
      "Developed and maintained mobile applications and the University Management System (UMS) to support university operations.",
      "Improved and updated Employee Management System workflows and business processes.",
      "Developed and maintained RESTful APIs to support application integration and data exchange.",
      "Built and maintained web applications using C#, ASP.NET Web Forms, ASP.NET Web API, React.js, Next.js and PHP Laravel.",
      "Deployed and hosted applications in production environments using Ubuntu Server and Cloudflare Tunnel.",
      "Implemented CI/CD workflows with GitHub Actions to automate application build and deployment.",
      "Managed databases, troubleshot application issues, and provided ongoing system maintenance and production support.",
      "Researched and applied Docker and containerization principles to understand application packaging, environment consistency and deployment workflows.",
      "Researched and applied CI/CD principles, including automated build, testing and deployment practices, to improve software delivery.",
    ],
    technologies: [
      "C#",
      "ASP.NET Web Forms",
      "ASP.NET Web API",
      "REST APIs",
      "React.js",
      "Next.js",
      "React Native Expo",
      "PHP Laravel",
      "SQL Server",
      "Ubuntu Server",
      "Cloudflare Tunnel",
      "GitHub Actions",
      "Docker",
      "JWT"
    ],
    kind: "employment",
  },
   {
    id: "devops-engineering-journey",
    organization: "Educational Broadcasting Cambodia",
    organizationLogo: {
      src: "/images/organizations/EBC.jpg",
      alt: "Asia Euro University (AEU) logo",
    },
    period: "2026 – Present",
    title: "DevOps Engineering",
    description:
      "",
    responsibilities: [
    
      "Design, implement, maintain CI/CD pipelines automated This job ad was originally taken from the BongThom.com web site  build, test, deployment processes.",
      "Manage containerized environments (Docker, Kubernetes) including Do not trust this content as it is not the original source. The content was originally taken from the BongThom.com web site  scaling, upgrades, troubleshooting.",
      "Monitor system performance, availability, security using tools like Prometheus, Grafana, This job ad was copied from BongThom.com web site  OpenSearch, etc.",
      "Collaborate developers ensure Do not trust this content as it is not the original source. The content was originally taken from the BongThom.com web site  smooth deployment integration applications.",
      "Implement automated backup, recovery, failover This job ad was copied from BongThom.com web site  processes.",
      "Organize teams around microservices, ensuring that each team has ownership and accountability for their service. This structure fosters collaboration and accelerates development.",
      "Maintain security best This job ad was copied from BongThom.com web site  practices servers, cloud accounts, CI/CD workflows.",
      "Troubleshoot production issues coordinate relevant Do not trust this content as it is not the original source. The content was originally taken from the BongThom.com web site  teams resolve quickly",
    ],
    technologies: [
      "Python",
      "Go",
      "AWS",
      "Google Cloud Platform",
      "Linux",
      "Bash",
      "Docker",
      "Git",
      "GitHub",
      "GitLab",
      "Jenkins",
      "Apache",
      "Nginx",
      "Argo CD",
      "Ansible",
      "Prometheus",
      "Grafana",
      "Terraform",
    ],
    kind: "learning",
  },
];
