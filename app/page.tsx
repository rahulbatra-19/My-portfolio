"use client";
import { TbCopy, TbCopyCheckFilled, TbDownload } from "react-icons/tb";
import { motion } from "framer-motion";
import socialLinks from "../constants/socialConsts";
import AnimatedButton from "@/components/UI/AnimatedButton";
import { products, workExperience, workExperienceData } from "@/constants/workExperience";
import { fadeInUp } from "@/components/Animation/CardAnimations";
import { topTools } from "@/constants/aboutConsts";
import mypicture from "@/assets/MyPictureHome.jpg";
import { projects } from "@/constants/projectsList";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { openOrDownloadCv } from "@/lib/openCv";
import Link from "next/link";

const Home = () => {
  const router = useRouter();
  const [isCopied, setIsCopied] = useState(false);
  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("rahul@sheetsyncers.com");
      setIsCopied(true);
      setTimeout(() => {
        setIsCopied(false);
      }, 2000);
    } catch {
      window.location.href = "mailto:rahul@sheetsyncers.com";
    }
  };
  const allProducts = [...projects, ...products];
  const currentRole = workExperience[0];

  return (
    <div className="flex flex-col gap-20 md:gap-28">
      <section className="grid items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <div className="mb-8 flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.24em] text-sec">
            <span>AI + Full Stack Engineer</span>
            <span>Delhi NCR, India</span>
            <span className="text-primary">Open to work</span>
          </div>
          <h1 className="font-display text-[18vw] leading-[0.82] tracking-tight sm:text-[84px] lg:text-[108px]">
            Rahul
            <br />
            Batra
          </h1>
          <p className="mt-8 max-w-xl text-lg leading-8 text-sec md:text-xl">
            I design and ship production SaaS, LLM-powered products, RAG
            workflows, and mobile applications with a craft-first approach.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <button
              className="inline-flex items-center gap-2 rounded-full bg-dark px-6 py-3 text-sm uppercase tracking-[0.16em] text-page cursor-pointer"
              onClick={openOrDownloadCv}
            >
              Download CV
              <TbDownload className="text-lg" />
            </button>
            <button
              className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] px-6 py-3 text-sm uppercase tracking-[0.16em] cursor-pointer"
              onClick={handleCopyEmail}
            >
              {isCopied ? "Copied" : "Copy Email"}
              {isCopied ? (
                <TbCopyCheckFilled className="text-lg" />
              ) : (
                <TbCopy className="text-lg" />
              )}
            </button>
          </div>
          <div className="mt-8 flex items-center gap-4">
            {socialLinks.map(({ link, icon: Icon }) => (
              <a
                key={link}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                className="text-dark/60 transition-colors hover:text-primary"
              >
                <Icon size={20} />
              </a>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="relative aspect-[3/4] overflow-hidden bg-lite">
            <Image
              src={mypicture}
              alt="Rahul Batra, AI + Full Stack Engineer"
              fill
              sizes="(max-width: 1024px) 100vw, 40vw"
              className="object-cover object-center"
              priority
            />
          </div>
          <div className="mt-4 flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-sec">
            <span>Portrait / 01</span>
            <span>Currently at BoloSign</span>
          </div>
        </div>
      </section>

      <section className="overflow-hidden border-y border-[var(--line)] py-4">
        <div className="marquee-track flex w-max gap-10 whitespace-nowrap text-sm uppercase tracking-[0.22em] text-sec">
          {[...topTools, ...topTools, ...topTools].map((tool, index) => (
            <span key={`${tool.name}-${index}`} className="flex items-center gap-10">
              {tool.name}
              <span className="text-primary">●</span>
            </span>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-sec">
              02 / Selected work
            </p>
            <h2 className="font-display mt-3 text-4xl md:text-6xl">
              Products in production
            </h2>
          </div>
          <Link
            href="/products"
            className="hidden text-xs uppercase tracking-[0.18em] text-sec hover:text-dark md:inline"
          >
            View all
          </Link>
        </div>
        <div className="flex flex-col">
          {allProducts.slice(0, 3).map((product, index) => (
            <motion.a
              key={product.name}
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              variants={fadeInUp}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              className="group grid gap-6 border-t border-[var(--line)] py-8 md:grid-cols-12 md:items-center"
            >
              <span className="text-xs tracking-[0.2em] text-sec md:col-span-1">
                0{index + 1}
              </span>
              <div className="relative aspect-[16/10] overflow-hidden bg-lite md:col-span-5">
                {product.image ? (
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    sizes="(max-width: 768px) 100vw, 40vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : null}
              </div>
              <div className="md:col-span-6">
                <h3 className="font-display text-3xl md:text-5xl">
                  {product.name}
                </h3>
                <p className="mt-3 max-w-xl text-sec">{product.description}</p>
                <p className="mt-5 text-xs uppercase tracking-[0.18em] text-primary">
                  View project →
                </p>
              </div>
            </motion.a>
          ))}
        </div>
        <AnimatedButton
          buttonText="All products"
          onClick={() => router.push("/products")}
        />
      </section>

      <section className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <p className="text-[11px] uppercase tracking-[0.24em] text-sec">
            03 / Experience
          </p>
          <h2 className="font-display mt-3 text-4xl md:text-5xl">
            Currently building
          </h2>
        </div>
        <div className="lg:col-span-8">
          <p className="text-sm uppercase tracking-[0.18em] text-primary">
            {currentRole.company} / {currentRole.duration}
          </p>
          <h3 className="mt-3 text-2xl md:text-3xl">{currentRole.role}</h3>
          <p className="mt-4 max-w-2xl text-sec">{currentRole.overview}</p>
          <ul className="mt-8 grid gap-4 md:grid-cols-2">
            {currentRole.achievements.map((achievement) => (
              <li
                key={achievement}
                className="border-t border-[var(--line)] pt-4 text-sm leading-6 text-sec"
              >
                {achievement}
              </li>
            ))}
          </ul>
          <AnimatedButton
            buttonText="Full experience"
            onClick={() => router.push("/experience")}
          />
        </div>
      </section>

      <section className="grid grid-cols-2 gap-px bg-[var(--line)] md:grid-cols-4">
        {workExperienceData.map((stat) => (
          <div key={stat.title} className="bg-page px-4 py-8 md:px-6">
            <p className="font-display text-5xl md:text-6xl">
              {stat.desc}
              <span className="text-primary">+</span>
            </p>
            <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-sec">
              {stat.title}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
};

export default Home;
