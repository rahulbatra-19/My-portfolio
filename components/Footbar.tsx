import Link from "next/link";
import socialLinks from "@/constants/socialConsts";

export default function Footer() {
  return (
    <footer className="engineering-footer">
      <Link className="engineering-brand" href="/"><span className="engineering-monogram" aria-hidden="true">rb<span>.</span></span>Rahul Batra</Link>
      <p>Full Stack Engineer · AI &amp; Automation</p>
      <div className="engineering-footer-socials">
        {socialLinks.map(({ link, icon: Icon }) => (
          <a href={link} key={link} target="_blank" rel="noopener noreferrer" aria-label={new URL(link).hostname} title={new URL(link).hostname}><Icon size={20} /></a>
        ))}
      </div>
    </footer>
  );
}
