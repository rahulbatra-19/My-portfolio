import { pageMetadata } from "@/constants/site";

export const metadata = pageMetadata({
  title: "About",
  description:
    "About Rahul Batra, an AI + Full Stack Engineer with 3+ years of experience building LLM-powered SaaS products using RAG, embeddings, vector databases, semantic search, React, Next.js, Node.js, and Python.",
  path: "/about",
});

export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
