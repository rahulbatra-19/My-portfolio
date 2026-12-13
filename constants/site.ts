// Canonical site URL used for SEO metadata, Open Graph, sitemap and robots.
// Override in production by setting NEXT_PUBLIC_SITE_URL (e.g. https://rahulbatra.dev).
// Falls back to the Vercel production URL when deployed, then to localhost in dev.
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const siteConfig = {
  name: "Rahul Batra",
  title: "Rahul Batra | Full Stack Software Engineer & Applied AI",
  description:
    "Rahul Batra builds SaaS and mobile applications with React, TypeScript, Node.js and AWS. Explore SheetSyncers, its AI Copilot and his work at BoloForms.",
  shortDescription:
    "SaaS, applied AI and mobile apps. Creator of SheetSyncers.",
  twitter: "@Rahul_batra_dev",
} as const;
