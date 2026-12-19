"use client";

import { useState } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { TbMenu2, TbX } from "react-icons/tb";
import ThemeToggle from "@/components/ThemeToggle";
import { cvFileName, cvUrl } from "@/constants/site";

const navItems = [
  { path: "/", label: "Home" },
  { path: "/products", label: "Products" },
  { path: "/experience", label: "Experience" },
  { path: "/about", label: "About" },
  { path: "/contact", label: "Contact" },
];

export default function NavBar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="engineering-nav">
      <div className="engineering-nav-inner">
        <Link href="/" className="engineering-brand" onClick={() => setIsOpen(false)} aria-label="Rahul Batra home"><span className="engineering-monogram" aria-hidden="true">rb<span>.</span></span><span>Rahul Batra</span></Link>
        <nav className={`engineering-nav-links ${isOpen ? "is-open" : ""}`} id="portfolio-nav" aria-label="Main navigation">
          {navItems.map(item => <Link key={item.path} href={item.path} aria-current={pathname === item.path ? "page" : undefined} onClick={() => setIsOpen(false)}>{item.label}</Link>)}
        </nav>
        <div className="engineering-nav-actions">
          <ThemeToggle className="engineering-theme-toggle" />
          <a className="engineering-resume" href={cvUrl} download={cvFileName}>Résumé <span aria-hidden="true">↓</span></a>
          <button className="engineering-menu" type="button" aria-expanded={isOpen} aria-controls="portfolio-nav" aria-label={isOpen ? "Close menu" : "Open menu"} onClick={() => setIsOpen(open => !open)}>{isOpen ? <TbX /> : <TbMenu2 />}</button>
        </div>
      </div>
    </header>
  );
}
