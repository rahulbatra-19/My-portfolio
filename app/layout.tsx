import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import NavBar from "@/components/Navbar";
import Footer from "@/components/Footbar";
import BlurBackgroundCircles from "@/components/UI/BlurBackgroundCircles";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Rahul Batra - Software Engineer",
  description: "Rahul Batra - Software Engineer",
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <NavBar />
        <div className="mx-auto max-w-[1280px] px-4 lg:pt-8 pt-2 mt-20">
          {children}
        </div>
        <Footer />
        <BlurBackgroundCircles />
      </body>
    </html>
  );
}
