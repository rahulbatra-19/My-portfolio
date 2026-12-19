import Link from "next/link";
import socialLinks from "@/constants/socialConsts";

const Footer = () => {
  return (
    <footer className="mt-auto border-t border-[var(--line)]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-8 px-5 py-10 md:flex-row md:items-end md:justify-between md:px-10">
        <div>
          <p className="font-display text-4xl leading-none md:text-5xl">
            Rahul Batra
          </p>
          <p className="mt-3 max-w-md text-sm text-sec">
            AI + Full Stack Engineer. Building production SaaS, LLM systems, and
            mobile products from Delhi NCR.
          </p>
        </div>
        <div className="flex flex-col gap-4 md:items-end">
          <div className="flex items-center gap-4">
            {socialLinks.map((link) => (
              <a
                href={link.link}
                target="_blank"
                rel="noopener noreferrer"
                key={link.link}
                className="text-dark/70 transition-colors hover:text-primary"
              >
                <link.icon size={20} />
              </a>
            ))}
          </div>
          <div className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.18em] text-sec">
            <Link href="/about">About</Link>
            <Link href="/products">Work</Link>
            <Link href="/contact">Contact</Link>
            <span>© {new Date().getFullYear()}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
