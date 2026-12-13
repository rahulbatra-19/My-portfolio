import { pageMetadata } from "@/constants/site";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Contact Rahul Batra for AI engineering, full stack development, LLM applications, RAG systems, SaaS products, and React Native mobile work.",
  path: "/contact",
});

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
