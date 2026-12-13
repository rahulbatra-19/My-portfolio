import bolosignMobileImage from "@/assets/Projects/bolosign_mobile.png";
import pdfmakerImage from "@/assets/Projects/pdfmaker.png";
import bolosignImage from "@/assets/Projects/Bolosign.png";
import type { StaticImport } from "next/dist/shared/lib/get-img-props";

export type Product = {
  name: string;
  description: string;
  highlights: string[];
  techStack: string[];
  url?: string;
  linkLabel?: string;
  image?: string | StaticImport;
  smallImage?: string | StaticImport;
};

export type WorkExperience = {
  company: string;
  role: string;
  duration: string;
  location: string;
  overview: string;
  achievements: string[];
  products: Product[];
};

export const workExperience: WorkExperience[] = [
  {
    company: "BoloSign (formerly BoloForms)",
    role: "Software Engineer (Full Stack)",
    duration: "Dec 2023 - Present",
    location: "Remote",

    overview:
      "Building AI-first e-signature SaaS across web, mobile, LLM-powered document workflows, integrations, and cloud infrastructure for 450K+ users.",

    achievements: [
      "Owned end-to-end development of core features for an AI-first e-signature platform.",
      "Contributed to 10x user growth, reaching 450K+ users and $1M+ ARR.",
      "Built AI-powered features for document analysis, automatic field placement, and spam detection.",
      "Developed LLM workflows for summarization, structured extraction, and document analysis.",
    ],

    products: [
      {
        name: "BoloSign",
        url: "https://bolosign.com",
        linkLabel: "Visit BoloSign",
        image: bolosignImage,
        smallImage: bolosignImage,
        description:
          "AI-first e-signature platform used by businesses to manage document workflows, approvals, digital signatures, and LLM-powered document analysis.",

        highlights: [
          "Owned end-to-end development of core features using React, Next.js, TypeScript, and Node.js, contributing to 450K+ users and $1M+ ARR.",
          "Developed LLM-powered document processing workflows for summarization, structured information extraction, and automated analysis using document chunking, embeddings, vector databases, and semantic search.",
          "Improved LLM application reliability through prompt engineering, structured outputs, response validation, context management, and token optimization.",
          "Built AI-powered features for document analysis, automatic field placement, and spam detection.",
          "Engineered an interactive PDF editor with drag-and-drop field placement, resizing, real-time previews, and high-fidelity, print-ready document rendering.",
          "Built 9+ CRM and cloud storage integrations across HubSpot, Pipedrive, GoHighLevel, Zoho CRM, Google Drive, Dropbox, OneDrive, Box, and SharePoint using OAuth 2.0, REST APIs, webhooks, and asynchronous processing.",
          "Contributed to enterprise security through multi-tenant architecture, RBAC, workspace isolation, audit logging, granular permissions, rate limiting, and DDoS mitigation.",
          "Improved backend performance and reliability through background job queues, caching, database optimization, and Docker-based deployments on AWS with CI/CD.",
        ],
        techStack: [
          "React",
          "Next.js",
          "TypeScript",
          "Node.js",
          "Python",
          "LLM APIs",
          "RAG",
          "Embeddings",
          "Vector Databases",
          "Semantic Search",
          "Prompt Engineering",
          "Express",
          "MongoDB",
          "AWS S3",
          "AWS Lambda",
          "AWS SQS",
          "AWS SES",
          "OAuth 2.0",
          "Webhooks",
          "REST APIs",
        ],
      },

      {
        name: "BoloSign Mobile",
        url: "https://www.boloforms.com/signature/mobile/",
        linkLabel: "View Mobile App",
        image: bolosignMobileImage,
        smallImage: bolosignMobileImage,
        description:
          "Cross-platform e-signature app for iOS and Android, covering PDF viewing, signature placement, and document signing.",

        highlights: [
          "Built and launched a cross-platform e-signature app from scratch using React Native and Expo.",
          "Designed mobile-first interfaces for PDF viewing, signature placement, and document signing, achieving 50K+ downloads.",
          "Integrated authentication, push notifications, and RevenueCat subscriptions.",
          "Owned end-to-end App Store and Google Play releases, policy compliance, and review issue resolution.",
          "Developed mobile-first document upload, PDF viewing, and signing workflows with reusable, touch-friendly components.",
        ],
        techStack: [
          "React Native",
          "Expo",
          "TypeScript",
          "Firebase",
          "Firebase Cloud Messaging",
          "RevenueCat",
          "AppsFlyer",
          "REST APIs",
          "iOS",
          "Android",
        ],
      },

      {
        name: "PDFMaker",
        url: "https://thepdfmaker.com",
        linkLabel: "Visit PDFMaker",
        image: pdfmakerImage,
        smallImage: pdfmakerImage,
        description:
          "Acquired document generation product that automates PDF creation by mapping CRM fields to document templates.",

        highlights: [
          "Automated PDF generation by mapping CRM fields to document templates across HubSpot, Pipedrive, GoHighLevel, and Zoho CRM.",
          "Built integrations that accounted for about 20% of marketplace-driven subscriptions.",
          "Implemented OAuth authentication and CRM-triggered document generation workflows.",
          "Worked across frontend, backend, deployment, and maintenance workflows.",
        ],
        techStack: [
          "React",
          "Node.js",
          "Express",
          "MongoDB",
          "OAuth",
          "Webhooks",
          "CRM APIs",
          "REST APIs",
          "JavaScript",
        ],
      },
    ],
  },
];

export const products: Product[] = workExperience.flatMap(
  (exp) => exp.products,
);

export const workExperienceData = [
  {
    title: "Years of Experience",
    desc: "3",
  },
  {
    title: "Users Served",
    desc: "450K",
  },
  {
    title: "Integrations Built",
    desc: "9",
  },
  {
    title: "Mobile Downloads",
    desc: "50K",
  },
];
