import type { Metadata } from "next";

// Canonical site URL used for SEO metadata, Open Graph, sitemap and robots.
// Override in production by setting NEXT_PUBLIC_SITE_URL (e.g. https://rahulbatra.dev).
// Falls back to the Vercel production URL when deployed, then to localhost in dev.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const cvUrl = "/RahulBatra_FullStack_Engineer_AI_Automations.pdf";
export const cvFileName = "RahulBatra_FullStack_Engineer_AI_Automations.pdf";

export const siteConfig = {
  name: "Rahul Batra",
  title: "Rahul Batra - AI + Full Stack Engineer",
  jobTitle: "AI + Full Stack Engineer",
  description:
    "Rahul Batra is an AI + Full Stack Engineer with 3+ years of experience building production SaaS applications, including an AI-first e-signature platform serving 450K+ users. He builds LLM-powered features with RAG, embeddings, vector databases, semantic search, and prompt engineering, using React, Next.js, TypeScript, Node.js, Python, and FastAPI.",
  shortDescription:
    "AI + Full Stack Engineer building LLM-powered SaaS products with RAG, vector search, React, Next.js, Node.js, and Python.",
  twitter: "@Rahul_batra_dev",
  email: "rahul@sheetsyncers.com",
  location: "Delhi NCR, India",
  keywords: [
    "Rahul Batra",
    "AI Engineer",
    "AI Full Stack Engineer",
    "Full Stack AI Engineer",
    "LLM Engineer",
    "Generative AI Engineer",
    "AI Application Developer",
    "LLM APIs",
    "Large Language Models",
    "Retrieval-Augmented Generation",
    "RAG",
    "Vector Databases",
    "Embeddings",
    "Semantic Search",
    "Vector Similarity Search",
    "Prompt Engineering",
    "Function Calling",
    "Structured Outputs",
    "Document AI",
    "LLM Document Processing",
    "AI-powered SaaS",
    "Full Stack Developer",
    "Full Stack Engineer",
    "Software Engineer",
    "React Developer",
    "Next.js Developer",
    "TypeScript Developer",
    "Node.js Developer",
    "Python Developer",
    "FastAPI Developer",
    "SaaS Developer",
    "React Native Developer",
    "Web Developer",
    "Frontend Engineer",
    "Backend Engineer",
    "Portfolio",
  ],
  sameAs: [
    "https://github.com/rahulbatra-19",
    "https://www.linkedin.com/in/rahulbatra06",
    "https://leetcode.com/u/rahul_batra/",
    "https://x.com/Rahul_batra_dev",
    "https://www.youtube.com/@SheetSyncers",
    "https://rahulbatra.vercel.app",
  ],
  knowsAbout: [
    "Artificial Intelligence",
    "Large Language Models",
    "LLM APIs",
    "Retrieval-Augmented Generation",
    "Vector Databases",
    "Embeddings",
    "Semantic Search",
    "Vector Similarity Search",
    "Prompt Engineering",
    "Function Calling",
    "Structured Outputs",
    "Document Processing",
    "React",
    "Next.js",
    "TypeScript",
    "Node.js",
    "Python",
    "FastAPI",
    "SaaS Architecture",
    "Multi-Tenant Architecture",
  ],
} as const;

export function pageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = `${title} | ${siteConfig.name}`;

  return {
    title,
    description,
    alternates: {
      canonical: path,
    },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
    },
    twitter: {
      title: fullTitle,
      description,
    },
  };
}

export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteUrl}/#website`,
        url: siteUrl,
        name: siteConfig.name,
        description: siteConfig.description,
        inLanguage: "en",
        publisher: { "@id": `${siteUrl}/#person` },
      },
      {
        "@type": "Person",
        "@id": `${siteUrl}/#person`,
        name: siteConfig.name,
        url: siteUrl,
        jobTitle: siteConfig.jobTitle,
        description: siteConfig.description,
        email: siteConfig.email,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Delhi NCR",
          addressCountry: "IN",
        },
        alumniOf: {
          "@type": "CollegeOrUniversity",
          name: "Ram Lal Anand College, University of Delhi",
        },
        worksFor: {
          "@type": "Organization",
          name: "BoloSign",
          url: "https://bolosign.com",
        },
        knowsAbout: [...siteConfig.knowsAbout],
        sameAs: [...siteConfig.sameAs],
      },
      {
        "@type": "ProfilePage",
        "@id": `${siteUrl}/#profile`,
        url: siteUrl,
        name: siteConfig.title,
        description: siteConfig.description,
        mainEntity: { "@id": `${siteUrl}/#person` },
      },
    ],
  };
}
