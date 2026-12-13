import sheetsyncersImage from "@/assets/Projects/sheetsyncers.jpg";
import sheetsyncersSmallImage from "@/assets/Projects/sheetsyncers.jpg";
export const projects = [
  {
    name: "SheetSyncers",
    url: "https://sheetsyncers.com/",
    linkLabel: "View SheetSyncers",
    image: sheetsyncersImage,
    smallImage: sheetsyncersSmallImage,
    description:
      "AI-powered CRM-to-Google Sheets SaaS and Google Workspace Add-on for syncing records, mapping fields, and generating spreadsheet insights.",

    highlights: [
      "Independently architected and launched a CRM-to-Google Sheets SaaS platform, acquiring 350+ users and paying customers, then extending it with AI-powered workflows.",
      "Built LLM-powered workflows using function calling and structured outputs for natural-language CRM imports, field mapping, spreadsheet analytics, and automated business insights.",
      "Engineered HubSpot, Pipedrive, and GoHighLevel sync pipelines supporting 10,000 records per sync, with OAuth 2.0, pagination, scheduled refreshes, retries, and rate-limit handling.",
      "Built and published a Google Sheets add-on using Google Apps Script, managing Google OAuth verification, Marketplace approval, and subscription billing through Dodo Payments.",
      "Provisioned AWS infrastructure using EC2, S3, CloudFront, and IAM, integrating Cloudflare, Docker, and GitHub Actions for automated CI/CD and production deployments.",
    ],

    techStack: [
      "React",
      "TypeScript",
      "Node.js",
      "MongoDB",
      "LLM APIs",
      "Function Calling",
      "Structured Outputs",
      "Google Sheets API",
      "Google Apps Script",
      "AWS",
      "Docker",
      "GitHub Actions",
    ],
  },
];
