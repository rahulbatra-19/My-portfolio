"use client";
import { useEffect, useState } from "react";
import { TbMoon, TbSun } from "react-icons/tb";

type Theme = "light" | "dark";

const ThemeToggle = ({ className = "" }: { className?: string }) => {
  const [theme, setTheme] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTheme(isDark ? "dark" : "light");
    setMounted(true);
  }, []);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("theme", next);
    } catch {}
  };

  return (
    <button
      type="button"
      aria-label="Toggle theme"
      title="Toggle theme"
      onClick={toggle}
      className={`flex h-10 w-10 items-center justify-center rounded-full border border-[var(--line)] text-dark/70 transition-colors hover:text-dark cursor-pointer ${className}`}
    >
      {mounted && theme === "dark" ? <TbSun /> : <TbMoon />}
    </button>
  );
};

export default ThemeToggle;
