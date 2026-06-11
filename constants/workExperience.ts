import sheetsyncersImage from "@/assets/projects/sheetsyncers.jpg";
import sheetsyncersSmallImage from "@/assets/projects/sheetsyncers.jpg";
import type { StaticImport } from "next/dist/shared/lib/get-img-props";
// export const workExperience = [
//   {
//     company: "Bolosign",
//     role: "Software Engineer (Full Stack)",
//     duration: "Dec 2023 – Present",
//     location: "Remote",
//     responsibilities: [
//       "Engineered and maintained the eSignature document workflow, including signer roles, sequencing, and multi-party signing.",
//       "Built backend logic for signature request creation, tracking, and status updates using Node.js and MongoDB.",
//       "Built automated reminder and expiration logic for pending documents, enhancing document lifecycle management and user accountability.",
//       "Optimized dashboard performance and load times through server-side rendering",
//       "Integrated third-party platforms (Airtable, Monday.com) to sync user activity and automate business tasks.",
//     ],
//     desc: "Contributed to products serving 400K+ users and scaling from $120K ARR to $1M+ ARR.Engineered and maintained the eSignature document workflow, including signer roles, sequencing, and multi-party signing.Built backend logic for signature request creation, tracking, and status updates using Node.js and MongoDB.",
//     highlights: [
//       "Delivered 100+ features and integrations for a SaaS platform, helping scale from 50K to 400K+ users and from $120K ARR to $1M+ ARR.",
//       "Built CRM integrations (HubSpot, Pipedrive, GoHighLevel, Zoho, etc.), enabling enterprise workflows and helping attract higher-value customers.",
//       "Developed a React Native (Expo) mobile application from scratch, contributing to 50K+ downloads across iOS and Android.",
//     ],
//     techStack: [
//       "React",
//       "Next.js",
//       "Node.js",
//       "Express",
//       "MongoDB",
//       "Tailwind CSS",
//       "AWS S3",
//       "AWS Lambda",
//     ],
//   },
//   // {
//   //   company: "SheetSyncers",
//   //   role: "Founder & Developer",
//   //   duration: "Mar 2026 – Present",
//   //   location: "India, Delhi",
//   //   responsibilities: [
//   //     "Built and optimized a mobile application for syncing Google Sheets with Microsoft Excel using React Native and TypeScript.",
//   //     "Implemented a robust backend using Node.js and MongoDB to handle data synchronization and API requests.",
//   //     "Developed a user-friendly interface with React Native and TypeScript to ensure seamless syncing between Google Sheets and Microsoft Excel.",
//   //     "Built a scalable backend using Node.js and MongoDB to handle data synchronization and API requests.",
//   //     "Built a user-friendly interface with React Native and TypeScript to ensure seamless syncing between Google Sheets and Microsoft Excel.",
//   //   ],
//   //   desc: "Worked on building and testing modern, responsive frontend applications using React.",
//   //   techStack: [
//   //     "React",
//   //     "Next.js",
//   //     "JavaScript",
//   //     "Playwright",
//   //     "Angular",
//   //     "HTML",
//   //     "CSS",
//   //     "Git",
//   //   ],
//   // },
// ];

export type Product = {
  name: string;
  description: string;
  highlights: string[];
  techStack: string[];
  url?: string;
  linkLabel?: string;
  image?:  string | StaticImport;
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
    company: "BoloForms",
    role: "Software Engineer (Full Stack)",
    duration: "Dec 2023 - Present",
    location: "Remote",

    overview:
      "Working across web, mobile, integrations, and cloud infrastructure to build SaaS products serving hundreds of thousands of users.",

    achievements: [
      "Delivered 100+ production features and integrations.",
      "Contributed to scaling products from 50K to 400K+ users.",
      "Contributed during growth from $120K ARR to $1M+ ARR.",
      "Worked directly with customers to build custom workflow solutions.",
    ],

    products: [
      {
        name: "BoloSign",
        url: "https://bolosign.com",
        linkLabel: "Visit BoloSign",
        image: sheetsyncersImage,
        smallImage: sheetsyncersSmallImage,
        description:
          "eSignature platform used by businesses to manage document workflows, approvals, and digital signatures.",

        highlights: [
          "Delivered 100+ production features across document workflows, automation, integrations, and user experience improvements.",
          "Built CRM integrations including HubSpot, Pipedrive, and GoHighLevel, expanding workflow automation capabilities and supporting adoption among premium and enterprise customers.",
          "Developed cloud storage integrations with Google Drive, Dropbox, OneDrive, Box, and SharePoint.",
          "Implemented OAuth authentication flows, webhook processing, and secure API integrations.",
          "Worked directly with customers to understand workflows and deliver automation solutions.",
          "Contributed to platform growth from 50K users and $120K ARR to 400K+ users and $1M+ ARR.",
        ],
        techStack: [
          "React",
          "Next.js",
          "TypeScript",
          "Node.js",
          "Express",
          "MongoDB",
          "Mongoose",
          "AWS S3",
          "AWS Lambda",
          "AWS SQS",
          "AWS SES",
          "OAuth",
          "Webhooks",
          "REST APIs",
        ],
      },

      {
        name: "BoloSign Mobile",
        url: "https://www.boloforms.com/signature/mobile/",
        linkLabel: "View Mobile App",
        image: sheetsyncersImage,
        smallImage: sheetsyncersSmallImage,
        description:
          "Mobile application extending the BoloSign platform to iOS and Android users.",

        highlights: [
          "Built the mobile application from scratch as part of a two-engineer team.",
          "Contributed to 50K+ downloads across iOS and Android platforms.",
          "Implemented Firebase Authentication, push notifications, and deep linking.",
          "Integrated RevenueCat for subscription management and in-app purchases.",
          "Led iOS development and App Store release management.",
          "Redesigned major user flows to improve usability and user retention.",
          "Extended core web platform functionality to mobile devices.",
          "Performed testing, debugging, release preparation, and production deployments.",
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
        image: sheetsyncersImage,
        smallImage: sheetsyncersSmallImage,
        description:
          "Document generation platform that automates PDF creation through CRM and workflow integrations.",

        highlights: [
          "Built HubSpot, Pipedrive, GoHighLevel, and Zoho CRM integrations.",
          "Implemented OAuth authentication and CRM-triggered document generation workflows.",
          "Built integrations responsible for approximately 20% of marketplace subscriptions.",
          "Served 10K+ users across marketplace and direct distribution channels.",
          "Worked across frontend, backend, deployment, and maintenance workflows.",
          "Developed API integrations for syncing customer data and triggering document generation.",
          "Collaborated with customers and stakeholders to understand integration requirements.",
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
    desc: "2.5",
  },
  {
    title: "Users Served",
    desc: "400K",
  },
  {
    title: "Features Shipped",
    desc: "200",
  },
  {
    title: "Mobile Downloads",
    desc: "50K",
  },
];
