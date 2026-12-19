"use client";
import { motion } from "framer-motion";
import SectionTitle from "@/components/UI/SectionTitle";
import socialLinks from "@/constants/socialConsts";
import { containerVariant, fadeInUp } from "@/components/Animation/CardAnimations";
import AnimatedParagraph from "@/components/Animation/AnimationParagragh";
import { skillsData } from "@/constants/aboutConsts";
import { openOrDownloadCv } from "@/lib/openCv";
import { TbDownload } from "react-icons/tb";
import mypicture from "@/assets/MyPicture.png";
import Image from "next/image";

const About = () => {
  return (
    <>
      <SectionTitle bgText="Profile" mainText="About" index="02" />

      <div className="grid gap-12 lg:grid-cols-12">
        <motion.div
          className="lg:col-span-4"
          initial="hidden"
          animate="show"
          variants={containerVariant}
        >
          <div className="relative aspect-[4/5] overflow-hidden bg-lite">
            <Image
              src={mypicture}
              alt="Rahul Batra, AI + Full Stack Engineer"
              fill
              sizes="(max-width: 1024px) 100vw, 32vw"
              className="object-cover object-[70%_28%]"
              priority
            />
          </div>
          <div className="mt-5 flex items-center gap-4">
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
        </motion.div>

        <motion.div
          className="lg:col-span-8"
          variants={containerVariant}
          initial="hidden"
          animate="show"
        >
          <p className="text-[11px] uppercase tracking-[0.24em] text-sec">
            AI + Full Stack Engineer
          </p>
          <h2 className="font-display mt-4 text-4xl leading-[0.95] md:text-6xl">
            Building products that feel considered, and scale in production.
          </h2>

          <div className="mt-10 space-y-6">
            <AnimatedParagraph>
              I&apos;m an AI + Full Stack Engineer with 3+ years of experience
              building production-grade SaaS applications, including an AI-first
              e-signature platform serving 450K+ users.
            </AnimatedParagraph>

            <AnimatedParagraph>
              I develop AI-powered features using LLMs, retrieval-augmented
              generation (RAG), embeddings, vector databases, semantic search,
              and prompt engineering. My work covers LLM document processing for
              summarization, structured information extraction, and automated
              analysis, with reliability improved through structured outputs,
              response validation, context management, and token optimization.
            </AnimatedParagraph>

            <AnimatedParagraph>
              Since joining{" "}
              <a
                className="text-primary underline-offset-4 hover:underline"
                href="https://bolosign.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                BoloSign
              </a>
              , I&apos;ve owned end-to-end features across React, Next.js,
              TypeScript, Node.js, and Python. That includes AI-powered document
              analysis, automatic field placement, spam detection, an interactive
              PDF editor, and 9+ CRM and cloud-storage integrations. I also built
              a React Native application from scratch that has reached 50,000+
              downloads across iOS and Android.
            </AnimatedParagraph>

            <AnimatedParagraph>
              Outside of work, I created{" "}
              <a
                className="text-primary underline-offset-4 hover:underline"
                href="https://sheetsyncers.com"
                target="_blank"
                rel="noopener noreferrer"
              >
                SheetSyncers
              </a>
              , an AI-powered CRM-to-Google Sheets SaaS and Google Workspace
              Add-on with 350+ users. I later extended it with LLM workflows
              using function calling and structured outputs for natural-language
              CRM imports, field mapping, spreadsheet analytics, and automated
              business insights.
            </AnimatedParagraph>

            <AnimatedParagraph>
              I hold a B.Sc. (Hons.) in Computer Science from Ram Lal Anand
              College, University of Delhi, with a 9.2 CGPA. I enjoy taking AI
              and full stack products from system design to cloud deployment.
            </AnimatedParagraph>
          </div>

          <button
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-dark px-6 py-3 text-sm uppercase tracking-[0.16em] text-page cursor-pointer"
            onClick={openOrDownloadCv}
          >
            Download CV
            <TbDownload className="text-lg" />
          </button>
        </motion.div>
      </div>

      <div className="mt-24">
        <div className="mb-10 flex items-end justify-between border-b border-[var(--line)] pb-5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-sec">
              Practice
            </p>
            <h2 className="font-display mt-3 text-4xl md:text-6xl">Skills</h2>
          </div>
        </div>
        <div className="grid gap-10 md:grid-cols-2">
          {skillsData.map((section) => (
            <motion.div
              variants={containerVariant}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              key={section.category}
              className="border-t border-[var(--line)] pt-6"
            >
              <motion.h3
                variants={fadeInUp}
                className="font-display text-3xl text-dark"
              >
                {section.category}
              </motion.h3>
              <motion.p
                variants={fadeInUp}
                className="mt-4 text-sm leading-7 text-sec md:text-base"
              >
                {section.skills.map((skill) => skill.name).join("  ·  ")}
              </motion.p>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
};

export default About;
