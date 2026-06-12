"use client";
import { motion, AnimatePresence, type Variants } from "framer-motion";
import { TbMenu2, TbX } from "react-icons/tb";
import { useEffect, useState } from "react";
import {
  fadeInItem,
  mobileMenuVariant,
  overlayVariant,
  staggerChildren,
} from "@/components/Animation/CardAnimations";
import { useRouter } from "next/navigation";
import { usePathname } from "next/navigation";
import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

const NavBar = () => {
  const router = useRouter();
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const navItems = [
    { path: "/", label: "Home" },
    { path: "/about", label: "About" },
    { path: "/experience", label: "Experience" },
    { path: "/products", label: "Products" },
    { path: "/contact", label: "Contact" },
  ];
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 0);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className={`lg:flex w-full fixed top-0 left-0 ${
        scrolled ? "bg-light " : "bg-transparent"
      }  z-50`}
      style={
        scrolled ? { boxShadow: "0 4px 12px 10px rgba(0, 0, 0, 0.04)" } : {}
      }
    >
      <div className="flex justify-between items-center max-w-[1280px] mx-auto w-full h-20 px-4">
        <div
          className="text-primary text-[32px] cursor-pointer"
          onClick={() => router.push("/")}
        >
          Rahul<span className="font-bold">Batra</span>
        </div>

        {/* Desktop Nav */}
        <nav className="lg:flex hidden gap-8 text-dark items-center">
          {navItems.map(({ path, label }) => {
            const isActive = pathname === path;
            return (
              <Link href={path} key={path} className="relative block">
                <div
                  className={`flex items-center gap-3 py-2 text-xl font-medium rounded cursor-pointer  ${
                    isActive ? "text-dark" : "text-dark/65 hover:text-dark/80"
                  }`}
                >
                  {label}
                </div>
                {isActive && (
                  <motion.div
                    layoutId="underline"
                    className="absolute left-0 -bottom-2 w-10 h-[6px] bg-primary rounded-full"
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </Link>
            );
          })}
          <ThemeToggle className="text-2xl h-10 w-10 border border-lite hover:border-dark/20" />
          <button
            className="bg-dark text-light px-10 py-2.5 rounded-lg text-base hover:cursor-pointer"
            onClick={() => router.push("/contact")}
          >
            Let&apos;s Talk
          </button>
        </nav>

        {/* Mobile Icon */}
        <div className="lg:hidden flex items-center gap-2">
          <ThemeToggle className="bg-light h-12 w-12 text-2xl border border-lite" />
          <div
            className="bg-light h-12 w-12 flex justify-center items-center rounded-lg text-3xl cursor-pointer border border-lite"
            onClick={() => setIsOpen(true)}
          >
            <TbMenu2 />
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isOpen && (
            <>
              {/* Overlay */}
              <motion.div
                className="fixed inset-0 z-40 bg-black/30 backdrop-blur-sm"
                variants={overlayVariant}
                initial="hidden"
                animate="show"
                exit="exit"
                onClick={() => setIsOpen(false)}
              />

              {/* Sliding Panel */}
              <motion.div
                className="lg:hidden block w-full h-dvh bg-light fixed top-0 left-0 z-50"
                variants={mobileMenuVariant as Variants}
                initial="hidden"
                animate="show"
                exit="exit"
              >
                <div className="flex justify-between items-center max-w-[1280px] mx-auto w-full h-20 px-4">
                  <div
                    className="text-primary text-[32px] cursor-pointer"
                    onClick={() => {
                      setIsOpen(false);
                      router.push("/");
                    }}
                  >
                    Rahul<span className="font-bold">Batra</span>
                  </div>
                  <div className="lg:hidden flex items-center gap-2">
                    <ThemeToggle className="bg-lite rounded-full h-12 w-12 text-2xl" />
                    <div
                      className="bg-lite rounded-full h-12 w-12 flex justify-center items-center text-2xl cursor-pointer"
                      onClick={() => setIsOpen(false)}
                    >
                      <TbX />
                    </div>
                  </div>
                </div>

                {/* Mobile Nav Items */}
                <motion.nav
                  className="flex flex-col gap-2 text-dark items-start px-6 py-2"
                  variants={staggerChildren}
                  initial="hidden"
                  animate="show"
                >
                  {navItems.map(({ path, label }) => {
                    const isActive = pathname === path;
                    return (
                      <motion.div key={path} variants={fadeInItem}>
                        <Link
                          href={path}
                          className="relative block"
                          onClick={() => setIsOpen(false)}
                        >
                          <div
                            className={`flex items-center gap-3 py-2 text-3xl font-light rounded cursor-pointer ${
                              isActive ? "text-dark" : "text-sec"
                            }`}
                          >
                            {label}
                          </div>
                          {isActive && (
                            <motion.div
                              layoutId="underline"
                              className="absolute left-0 -bottom-1 w-10 h-[6px] bg-primary rounded-full"
                              transition={{
                                type: "spring",
                                stiffness: 500,
                                damping: 30,
                              }}
                            />
                          )}
                        </Link>
                      </motion.div>
                    );
                  })}

                  <motion.div variants={fadeInItem} className="w-full">
                    <button
                      className="w-full bg-dark text-light px-10 py-3.5 rounded-lg text-base hover:cursor-pointer mt-8"
                      onClick={() => {
                        setIsOpen(false);
                        router.push("/contact");
                      }}
                    >
                      Let&apos;s Talk
                    </button>
                  </motion.div>
                </motion.nav>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default NavBar;
