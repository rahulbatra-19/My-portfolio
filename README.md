# Rahul Batra · Portfolio

[Live portfolio](https://rahulbatra.vercel.app/) · [SheetSyncers case study](https://rahulbatra.vercel.app/products#copilot)

Next.js App Router, TypeScript, Tailwind CSS, Framer Motion and Resend.

## Local development

Use Node.js 22 and run `npm install` followed by `npm run dev`.
Open http://localhost:3000. Run `npm run lint` and `npm run build` before deployment.

## Content

- `constants/projectsList.ts` contains independent projects.
- `constants/workExperience.ts` contains employment history and team products.
- `app/products/page.tsx` includes the Copilot walkthrough.
- `constants/site.ts` supplies page and social metadata.

## Configuration

Set `NEXT_PUBLIC_SITE_URL` to the canonical production origin.
For contact delivery, set `RESEND_API_KEY`, `CONTACT_FROM_EMAIL` (verified sender)
and `CONTACT_TO_EMAIL` in .env.local or the deployment settings. Keep these
server variables private. Without them the contact endpoint returns 503.

The contact route limits valid submissions per running instance over ten minutes.
It allows five per Vercel client IP or thirty shared when no trusted IP is
available. Cold starts reset counters. Use an edge rule for deployment-wide limits.
