"use client";
import { useEffect, useState } from "react";
import { TbMoon, TbSun } from "react-icons/tb";

type Theme = "light" | "dark";

const ThemeToggle = ({ className = "" }: { className?: string }) => {
  const [theme, setTheme] = useState<Theme>("light");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark");
    setTimeout(() => {
      setTheme(isDark ? "dark" : "light");
    }, 100);
    setTimeout(() => {
      setMounted(true);
    }, 100);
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
      className={`flex items-center justify-center rounded-lg cursor-pointer text-dark/65 hover:text-dark transition-colors ${className}`}
    >
      {/* Avoid hydration mismatch: render the moon until mounted */}
      {mounted && theme === "dark" ? <TbSun /> : <TbMoon />}
    </button>
  );
};

export default ThemeToggle;
