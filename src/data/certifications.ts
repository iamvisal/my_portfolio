import type { Certification } from "@/types";

/**
 * Only officially earned certifications belong here. Courses and self-study
 * are intentionally kept separate and must not be added to this list.
 */
export const certifications: Certification[] = [
  // {
  //   id: "ai-certificate",
  //   name: "Certificate of Participation",
  //   issuer: "Asia Euro University",
  //   // TODO: confirm issueDate (format "YYYY-MM"), e.g. issueDate: "2025-01",
  //   // TODO: add credentialId / verificationUrl only if they really exist.
  //   certificateImage: {
  //     src: "/images/Certificate/AI_Certificates.jpg",
  //     alt: "Asia Euro University Certificate of Participation",
  //   },
  //   // "View" opens this. Choose ONE, or remove the line to open the cover image:
  //   // viewUrl: "/images/Certificate/AI_Certificates.jpg", // image
  //   // viewUrl: "/certificates/participation.pdf",         // PDF in public/certificates/
  //   // viewUrl: "https://your-real-website-link",          // website
  // },
  // {
  //   id: "appreciates-certificate",
  //   name: "Certificate of Commendation",
  //   issuer: "Asia Euro University",
  //   // TODO: confirm issueDate (format "YYYY-MM"), e.g. issueDate: "2025-01",
  //   // TODO: add credentialId / verificationUrl only if they really exist.
  //   certificateImage: {
  //     src: "/images/Certificate/Certificate of Commendation.png",
  //     alt: "Asia Euro University Certificate of Commendation",
  //   },
  //        viewUrl: "/certificates/commendation.pdf",
  // },
];