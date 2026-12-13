import { pageMetadata } from "@/constants/site";

export const metadata = pageMetadata({
  title: "Products",
  description:
    "Products built by Rahul Batra, including SheetSyncers AI-powered CRM-to-Google Sheets workflows, BoloSign AI-first e-signature platform, BoloSign Mobile, and PDF Maker document automation.",
  path: "/products",
});

export default function ProductsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
