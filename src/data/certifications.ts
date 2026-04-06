// Certification data interface
export interface CertificationData {
  id: number;
  title: string;
  issuer: string;
  date: string;
  credentialUrl: string;
  description: string;
}

// Certifications array - Update with your certifications
export const certifications: CertificationData[] = [
  {
    id: 1,
    title: "GEN AI Using IBM Watsonx", // Update certification title
    issuer: "IBM", // Update certification issuer
    date: "June 2025", // Update date
    credentialUrl: "https://courses.adroitprolearn.skillsnetwork.site/certificates/46cc12ec31994123a877d99b0184f655", // Update with your credential URL
    description: "Validated expertise in applied generative AI, natural language processing, and prompt engineering through hands-on development with IBM Watsonx." // Update description
  },
  {
    id: 2,
    title: "2nd place in GSEA Chennai for KalkiNI", // Update certification title
    issuer: "EO Chenni", // Update certification issuer
    date: "2025", // Update date
    credentialUrl: "https://drive.google.com/file/d/130JNy1SHKmxo2NZrTQczmTX-92HuuXgL/view", // Update with your credential URL
    description: "demonstrating entrepreneurial vision, leadership, and strategic thinking in a prestigious student entrepreneurship competition." // Update description
  },
];