"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { cvFileName, cvUrl, siteConfig } from "@/constants/site";
import { projects } from "@/constants/projectsList";
import { products, workExperience, type Product } from "@/constants/workExperience";

const featuredProducts = [...projects, ...products];
const projectRoles: Record<string, { role: string; context: string; tags: string[]; color: string }> = {
  SheetSyncers: { role: "Founder / Solo engineer", context: "Independent SaaS", tags: ["Function calling", "OAuth 2.0", "Scheduled sync"], color: "sheets" },
  BoloSign: { role: "Full stack engineer", context: "Production SaaS", tags: ["PDF rendering", "Node.js", "AWS"], color: "bolo" },
  "BoloSign Mobile": { role: "Mobile engineer", context: "iOS & Android", tags: ["React Native", "Expo", "RevenueCat"], color: "mobile" },
  PDFMaker: { role: "Integration engineer", context: "Production SaaS", tags: ["REST APIs", "Webhooks", "Documents"], color: "pdf" },
};

const impact = [
  { value: "3+", label: "Years in production" },
  { value: "450K+", label: "Users on BoloSign" },
  { value: "9+", label: "CRM & storage integrations" },
  { value: "50K+", label: "Mobile app downloads" },
];

const stack = [
  { title: "Frontend", tools: "React · Next.js · TypeScript · Tailwind CSS · React Native" },
  { title: "Backend & Data", tools: "Node.js · Express · PostgreSQL · MongoDB · Redis · REST APIs" },
  { title: "AI & Automation", tools: "LLM APIs · Function calling · RAG · Structured outputs · OAuth" },
  { title: "Cloud & DevOps", tools: "AWS · Docker · GitHub Actions · SQS · Cloudflare" },
];

function SystemVisual() {
  return (
    <figure className="system-panel">
      <div className="system-panel-top"><span className="system-label"><i />Production mindset</span><span className="technical-label">SYSTEM DESIGN</span></div>
      <div className="system-visual" aria-label="Illustrative CRM automation system">
        <div className="system-node">
          <span className="technical-label">INPUT</span>
          <strong>CRM records</strong>
          <div className="system-chips"><span>HubSpot</span><span>Pipedrive</span></div>
        </div>
        <div className="system-link" aria-hidden="true"><i /></div>
        <div className="system-node system-engine">
          <span className="engine-symbol" aria-hidden="true">✳</span>
          <div><span className="technical-label">PROCESS</span><strong>Automation engine</strong><small>Validate · map · retry</small></div>
          <span className="engine-indicator" aria-hidden="true">●</span>
        </div>
        <div className="system-link" aria-hidden="true"><i /></div>
        <div className="system-node">
          <span className="technical-label">OUTPUT</span>
          <strong>Structured data</strong>
          <div className="system-grid" aria-hidden="true">{Array.from({ length: 9 }, (_, index) => <i key={index} />)}</div>
        </div>
      </div>
      <div className="system-panel-bottom"><span>Node.js</span><span>REST APIs</span><span>Queues</span><span>AI</span></div>
      <figcaption>Illustrative workflow inspired by my CRM integrations.</figcaption>
    </figure>
  );
}

function SectionHeading({ label, title, description, action }: { label: string; title: string; description: string; action?: { href: string; text: string } }) {
  return (
    <div className="section-heading">
      <div><p className="portfolio-eyebrow">{label}</p><h2>{title}</h2></div>
      <div className="section-description"><p>{description}</p>{action && <Link href={action.href} className="portfolio-text-link">{action.text}</Link>}</div>
    </div>
  );
}

function ProjectCard({ product, index, onRead }: { product: Product; index: number; onRead: (project: Product) => void }) {
  const info = projectRoles[product.name] ?? { role: "Software engineer", context: "Production project", tags: product.techStack.slice(0, 3), color: "pdf" };
  const wide = index === 0 || index === featuredProducts.length - 1;
  return (
    <article className={`engineering-project ${wide ? "project-wide" : ""} ${index === featuredProducts.length - 1 ? "project-reverse" : ""}`}>
      <div className={`project-image project-image-${info.color}`}>
        {product.image && <Image src={product.image} alt={`${product.name} product interface`} sizes={wide ? "(max-width: 760px) 100vw, 55vw" : "(max-width: 760px) 100vw, 50vw"} />}
      </div>
      <div className="project-details">
        <div className="project-meta"><span>{info.role}</span><span>{info.context}</span></div>
        <h3>{product.name}<span>.</span></h3>
        <p>{product.description}</p>
        <div className="project-tags">{info.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
        <div className="project-actions">
          <button type="button" onClick={() => onRead(product)} className="portfolio-text-link">Read case study <span aria-hidden="true">+</span></button>
          {product.url && <a href={product.url} target="_blank" rel="noopener noreferrer">{product.linkLabel ?? "Live product"}</a>}
        </div>
      </div>
    </article>
  );
}

export default function Home() {
  const [selectedProject, setSelectedProject] = useState<Product | null>(null);
  const [copyStatus, setCopyStatus] = useState("");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const copyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => { if (copyTimer.current) clearTimeout(copyTimer.current); }, []);

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopyStatus("Email copied to clipboard");
    } catch {
      setCopyStatus(siteConfig.email);
    }
    if (copyTimer.current) clearTimeout(copyTimer.current);
    copyTimer.current = setTimeout(() => setCopyStatus(""), 3000);
  }

  function openCaseStudy(product: Product) {
    setSelectedProject(product);
    dialogRef.current?.showModal();
  }

  return (
    <main className="engineering-home">
      <section className="engineering-hero" aria-labelledby="hero-title">
        <div>
          <p className="hero-availability"><span aria-hidden="true" /> Open to full-time roles <span className="availability-divider">/</span> {siteConfig.location}</p>
          <h1 id="hero-title">Engineering<br /> ideas into<br /><em>real products.</em></h1>
          <p className="hero-description">I&apos;m Rahul, a full-stack engineer building reliable SaaS platforms, AI-powered workflows, and products that people actually use.</p>
          <div className="hero-actions">
            <a className="portfolio-button portfolio-primary" href="#work">Explore my work</a>
            <Link className="portfolio-button portfolio-secondary" href="/contact">Get in touch</Link>
          </div>
          <div className="hero-socials">
            <a href="https://github.com/rahulbatra-19" target="_blank" rel="noopener noreferrer">GitHub</a>
            <span aria-hidden="true">·</span>
            <a href="https://www.linkedin.com/in/rahulbatra06/" target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <span aria-hidden="true">·</span>
            <button type="button" onClick={handleCopyEmail}>Copy email</button>
          </div>
        </div>
        <SystemVisual />
      </section>

      <section className="engineering-impact" aria-label="Engineering impact">
        {impact.map(item => <div key={item.label}><strong>{item.value}</strong><span>{item.label}</span></div>)}
      </section>

      <section id="work" className="engineering-section">
        <SectionHeading label="Selected work" title="Built for the real world." description="Products I've owned, shipped, and helped scale, with a closer look at the engineering behind each one." />
        <div className="engineering-projects">{featuredProducts.map((product, index) => <ProjectCard key={product.name} product={product} index={index} onRead={openCaseStudy} />)}</div>
        <Link className="portfolio-text-link section-more" href="/products">Explore all products</Link>
      </section>

      <section id="experience" className="engineering-section">
        <SectionHeading label="Experience" title="From idea to production." description="End-to-end engineering across product development, backend architecture, infrastructure and customer-facing workflows." action={{ href: "/experience", text: "Full experience" }} />
        <div className="engineering-experience">
          {workExperience.map(exp => (
            <article key={exp.company} className="experience-card">
              <div className="experience-head"><span className="company-mark" aria-hidden="true">B.</span><div><h3>{exp.company}</h3><p>{exp.role}</p></div><span className="technical-label">{exp.duration}</span></div>
              <p>{exp.overview}</p>
              <ul>{exp.achievements.map(achievement => <li key={achievement}>{achievement}</li>)}</ul>
            </article>
          ))}
          <aside className="principles-card">
            <p className="portfolio-eyebrow">How I build</p><h3>Reliable by design.</h3>
            <div><strong>Own the outcome</strong><span>From requirements to deployment.</span></div>
            <div><strong>Build for failure</strong><span>Retries, observability and predictable systems.</span></div>
            <div><strong>Keep it practical</strong><span>Clear architecture, measurable impact.</span></div>
          </aside>
        </div>
      </section>

      <section id="stack" className="engineering-section">
        <SectionHeading label="Tech stack" title="Tools to solve problems." description="My stack spans modern web development, scalable backend services, practical AI integration and cloud infrastructure." action={{ href: "/about", text: "All skills and about me" }} />
        <div className="engineering-stack">{stack.map(category => <article key={category.title}><h3>{category.title}</h3><p>{category.tools}</p></article>)}</div>
      </section>

      <section id="contact" className="engineering-contact">
        <div><p className="portfolio-eyebrow">Let&apos;s connect</p><h2>Have something worth <em>building?</em></h2><p>I&apos;m open to full-stack, backend and AI automation engineering roles.</p><a className="portfolio-text-link contact-email" href={`mailto:${siteConfig.email}`}>{siteConfig.email}</a></div>
        <div className="contact-actions">
          <a className="portfolio-button portfolio-primary" href={`mailto:${siteConfig.email}`}>Email me</a>
          <button className="portfolio-button portfolio-secondary" type="button" onClick={handleCopyEmail}>Copy email</button>
          <a className="portfolio-button portfolio-secondary" href={cvUrl} download={cvFileName}>Download résumé</a>
        </div>
      </section>

      <dialog ref={dialogRef} className="case-dialog" aria-labelledby="case-title" onClose={() => setSelectedProject(null)} onClick={event => { if (event.target === event.currentTarget) { const rect = event.currentTarget.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) event.currentTarget.close(); } }}>
        <div className="case-dialog-heading"><p className="technical-label">ENGINEERING CASE STUDY</p><button type="button" aria-label="Close case study" onClick={() => dialogRef.current?.close()}>×</button></div>
        {selectedProject && <div className="case-body">
          {selectedProject.image && <Image className="case-image" src={selectedProject.image} alt={`${selectedProject.name} product interface`} sizes="(max-width: 760px) 100vw, 760px" />}
          <h2 id="case-title">{selectedProject.name}</h2><p>{selectedProject.description}</p>
          <h3>Engineering work & outcomes</h3><ul>{selectedProject.highlights.map(item => <li key={item}>{item}</li>)}</ul>
          <h3>Technologies</h3><div className="project-tags">{selectedProject.techStack.map(tag => <span key={tag}>{tag}</span>)}</div>
          {selectedProject.url && <a className="portfolio-button portfolio-primary" href={selectedProject.url} target="_blank" rel="noopener noreferrer">{selectedProject.linkLabel ?? "Live product"}</a>}
        </div>}
      </dialog>
      <div role="status" aria-live="polite" className={`portfolio-toast ${copyStatus ? "visible" : ""}`}>{copyStatus}</div>
    </main>
  );
}
