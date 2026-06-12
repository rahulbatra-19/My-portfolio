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
  title: "Rahul Batra - Full Stack Software Engineer",
  description:
    "Rahul Batra is a Full Stack Software Engineer with 2.5+ years of experience building SaaS products, integrations, and mobile applications with React, Next.js, and Node.js.",
  shortDescription:
    "Full Stack Software Engineer building SaaS products, integrations, and mobile apps with React, Next.js, and Node.js.",
  twitter: "@Rahul_batra_dev",
} as const;
