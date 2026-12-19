"use client";
import { motion, AnimatePresence } from "framer-motion";
import { TbMenu2, TbX } from "react-icons/tb";
import { useEffect, useState } from "react";
import {
  fadeInItem,
  mobileMenuVariant,
  staggerChildren,
} from "@/components/Animation/CardAnimations";
import { usePathname } from "next/navigation";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

const navItems = [
  { path: "/", label: "Home", index: "01" },
  { path: "/about", label: "About", index: "02" },
  { path: "/experience", label: "Experience", index: "03" },
  { path: "/products", label: "Products", index: "04" },
  { path: "/contact", label: "Contact", index: "05" },
];

const NavBar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 8);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
  }, [pathname]);

  return (
    <header
      className={`fixed top-0 left-0 z-50 w-full transition-colors duration-300 ${
        scrolled || isOpen
          ? "bg-page/90 backdrop-blur-md border-b border-[var(--line)]"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-[72px] w-full max-w-[1440px] items-center justify-between px-5 md:px-10">
        <Link href="/" className="group flex items-baseline gap-3">
          <span className="font-display text-[28px] leading-none tracking-tight">
            Rahul Batra
          </span>
          <span className="hidden text-[10px] uppercase tracking-[0.24em] text-sec sm:inline">
            Studio
          </span>
        </Link>

        <nav className="hidden items-center gap-8 lg:flex">
          {navItems.map(({ path, label, index }) => {
            const isActive = pathname === path;
            return (
              <Link href={path} key={path} className="group flex items-baseline gap-2">
                <span className="text-[10px] tracking-[0.18em] text-sec">
                  {index}
                </span>
                <span
                  className={`text-sm tracking-wide transition-colors ${
                    isActive ? "text-dark" : "text-dark/55 group-hover:text-dark"
                  }`}
                >
                  {label}
                </span>
              </Link>
            );
          })}
          <ThemeToggle />
          <Link
            href="/contact"
            className="rounded-full bg-dark px-5 py-2.5 text-xs uppercase tracking-[0.18em] text-page transition-opacity hover:opacity-80"
          >
            Let&apos;s Talk
          </Link>
        </nav>

        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle />
          <button
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] text-xl cursor-pointer"
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <TbX /> : <TbMenu2 />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="lg:hidden border-t border-[var(--line)] bg-page px-5 pb-10 pt-8"
            variants={mobileMenuVariant}
            initial="hidden"
            animate="show"
            exit="exit"
          >
            <motion.nav
              className="flex flex-col gap-5"
              variants={staggerChildren}
              initial="hidden"
              animate="show"
            >
              {navItems.map(({ path, label, index }) => {
                const isActive = pathname === path;
                return (
                  <motion.div key={path} variants={fadeInItem}>
                    <Link
                      href={path}
                      className="flex items-baseline justify-between border-b border-[var(--line)] pb-4"
                      onClick={() => setIsOpen(false)}
                    >
                      <span className="font-display text-4xl">{label}</span>
                      <span
                        className={`text-xs tracking-[0.2em] ${
                          isActive ? "text-primary" : "text-sec"
                        }`}
                      >
                        {index}
                      </span>
                    </Link>
                  </motion.div>
                );
              })}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default NavBar;
