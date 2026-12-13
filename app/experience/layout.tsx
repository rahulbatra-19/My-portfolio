import { pageMetadata } from "@/constants/site";

export const metadata = pageMetadata({
  title: "Experience",
  description:
    "Rahul Batra's experience as a Software Engineer at BoloSign, building AI-first e-signature SaaS features, LLM document processing, RAG workflows, PDF editing, CRM integrations, and a React Native mobile app with 50K+ downloads.",
  path: "/experience",
});

export default function ExperienceLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
