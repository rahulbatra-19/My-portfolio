import sheetsyncersImage from "@/assets/Projects/sheetsyncers.jpg";
export const projects = [
  {
    name: "SheetSyncers",
    url: "https://sheetsyncers.com/",
    linkLabel: "View SheetSyncers",
    image: sheetsyncersImage,
    smallImage: sheetsyncersImage,
    description:
      "I built SheetSyncers so teams can sync CRM records to Google Sheets and use an AI Copilot to explore their data.",

    highlights: [
      "Launched independently and grew the product to 300+ users, including paying customers.",
      "Built OAuth connections for Pipedrive and GoHighLevel, with token management, paginated imports and field mapping.",
      "Implemented a Gemini Copilot with 10 tools for spreadsheet analysis, formula generation and Pipedrive import setup.",
      "Added expiring previews so users can review proposed cell changes before applying them.",
      "Published a Google Workspace add-on using Apps Script and CLASP.",
      "Set up deployments to AWS with GitHub Actions and handled customer support.",
    ],

    techStack: [
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Tailwind CSS",
      "Google Sheets API",
      "Gemini API",
      "Google Apps Script",
      "CLASP",
      "AWS",
      "GitHub Actions",
    ],
  },
];
