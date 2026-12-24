"use client";
import { motion } from "framer-motion";
import SectionTitle from "@/components/UI/SectionTitle";
import socialLinks from "@/constants/socialConsts";
import {
  containerVariant,
  fadeIn,
  fadeInLeft,
  fadeInUp,
} from "@/components/Animation/CardAnimations";
import AnimatedParagraph from "@/components/Animation/AnimationParagragh";
import { skillsData } from "@/constants/aboutConsts";
import { openOrDownloadCv } from "@/lib/openCv";
import { TbDownload } from "react-icons/tb";
import mypicture from "@/assets/MyPicture.jpg";
import { useRouter } from "next/navigation";
import Image from "next/image";

const About = () => {
  const router = useRouter();

  return (
    <>
      <div className="w-full rounded-3xl bg-light p-6">
        <SectionTitle bgText="About Me" mainText="About Me" />

        <motion.div className="grid lg:grid-cols-3 grid-cols-1 gap-6">
          {/* Left Column - Image & Socials */}
          <div className="col-span-1">
            <div className="relative aspect-square bg-lite/50 rounded-full overflow-hidden flex justify-center items-center">
              <Image
                src={mypicture}
                alt="Rahul Batra, AI + Full Stack Engineer"
                fill
                sizes="(max-width: 1023px) 90vw, 360px"
                loading="eager"
                fetchPriority="high"
                placeholder="blur"
                className="rounded-full object-cover object-[center_35%]"
              />
            </div>
            <div className="flex justify-center items-center gap-2 mt-4 mb-4">
              {socialLinks.map(({ link, icon: Icon }) => (
                <motion.a
                  variants={fadeInLeft}
                  key={link}
                  href={link}
                  target="_blank"
                  className="bg-lite rounded-lg p-3 flex items-center justify-center"
                >
                  <Icon size={24} className="text-dark" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Right Column - Details */}
          <motion.div
            className="col-span-2"
            variants={containerVariant}
            initial="hidden"
            animate="show"
          >
            <motion.div variants={fadeIn}>
              <div className="xl:gap-4 lg:gap-3 gap-0 xl:text-6xl lg:text-5xl text-[32px] font-bold">
                <h1 className="inline-flex">Rahul </h1>
                <span className="inline-flex stroke-text2 ml-2 md:ml-4">
                  Batra
                </span>
              </div>

              <div className="xl:text-3xl lg:text-2xl text-xl text-sec font-medium my-2">
                <h2>AI + Full Stack Engineer</h2>
              </div>
            </motion.div>

            <motion.div variants={containerVariant}>
              <AnimatedParagraph>
                I&apos;m an AI + Full Stack Engineer with 3+ years of experience
                building production-grade SaaS applications, including an
                AI-first e-signature platform serving 450K+ users.
              </AnimatedParagraph>

              <AnimatedParagraph className="mt-4">
                I develop AI-powered features using LLMs, retrieval-augmented
                generation (RAG), embeddings, vector databases, semantic search,
                and prompt engineering. My work covers LLM document processing
                for summarization, structured information extraction, and
                automated analysis, with reliability improved through structured
                outputs, response validation, context management, and token
                optimization.
              </AnimatedParagraph>

              <AnimatedParagraph className="mt-4">
                Since joining{" "}
                <span
                  className="inline-block text-primary underline-offset-4 underline cursor-pointer"
                  onClick={() => window.open("https://bolosign.com", "_blank")}
                >
                  BoloSign
                </span>
                , I&apos;ve owned end-to-end features across React, Next.js,
                TypeScript, Node.js, and Python. That includes AI-powered
                document analysis, automatic field placement, spam detection, an
                interactive PDF editor, and 9+ CRM and cloud-storage
                integrations. I also built a React Native application from
                scratch that has reached 50,000+ downloads across iOS and
                Android.
              </AnimatedParagraph>

              <AnimatedParagraph className="mt-4">
                Outside of work, I created{" "}
                <span
                  className="inline-block text-primary underline-offset-4 underline cursor-pointer"
                  onClick={() =>
                    window.open("https://sheetsyncers.com", "_blank")
                  }
                >
                  SheetSyncers
                </span>
                , an AI-powered CRM-to-Google Sheets SaaS and Google Workspace
                Add-on with 350+ users. I later extended it with LLM workflows
                using function calling and structured outputs for
                natural-language CRM imports, field mapping, spreadsheet
                analytics, and automated business insights.
              </AnimatedParagraph>
              <AnimatedParagraph className="mt-4">
                I hold a B.Sc. (Hons.) in Computer Science from Ram Lal Anand
                College, University of Delhi, with a 9.2 CGPA. I enjoy taking
                AI and full stack products from system design to cloud
                deployment.
              </AnimatedParagraph>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="w-full flex justify-end items-center my-6"
            >
              <button
                className="px-8 py-3 bg-primary text-white rounded-lg cursor-pointer flex justify-center items-center gap-2"
                onClick={openOrDownloadCv}
              >
                Download CV
                <TbDownload className="text-xl" />
              </button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
      {/* <motion.div
        variants={containerVariant}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="grid xl:grid-cols-4 lg:grid-cols-2 grid-cols-2  lg:gap-6 gap-4 mt-6"
      >
        {aboutData.map(({ title, desc }) => (
          <motion.div
            key={title}
            variants={fadeInUp}
            className="flex flex-col gap-2 bg-light p-6 lg:py-16 rounded-3xl xl:aspect-square lg:aspect-auto aspect-square justify-center items-center"
          >
            <p className="text-sec  font-bold tracking-wide w-full flex justify-center items-center xl:text-8xl md:text-9xl text-5xl stroke-text2">
              {desc} <span className="font-extralight">+</span>
            </p>
            <h3 className="text-dark/80  font-semibold uppercase lg:text-xl text-base text-center px-2 leading-5">
              {title}
            </h3>
          </motion.div>
        ))}
      </motion.div> */}
      <div className="w-full rounded-3xl bg-light p-6 mt-6">
        <SectionTitle bgText="My Skills" mainText="My Skills" />
        <div className="grid xl:grid-cols-3 lg:grid-cols-2 grid-cols-1 gap-6">
          {skillsData.map((section) => (
            <motion.div
              variants={containerVariant}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              key={section.category}
              className=" rounded-2xl p-6 bg-lite"
            >
              <motion.h3
                variants={fadeInUp}
                className="text-xl font-semibold mb-4 text-dark"
              >
                {section.category}
              </motion.h3>
              <motion.div
                variants={containerVariant}
                className="grid md:grid-cols-4 grid-cols-4 gap-x-3 md:gap-y-1 gap-y-2 text-sm "
              >
                {section.skills.map((skill) => (
                  <motion.div
                    key={skill.name}
                    variants={fadeInLeft}
                    className=" text-center flex justify-center items-center flex-col gap-2 "
                  >
                    <div className="aspect-square w-full bg-light rounded-xl flex justify-center items-center px-1">
                      {skill.image ? (
                        <Image
                          src={skill.image}
                          alt={skill.name}
                          width={56}
                          height={56}
                          sizes="56px"
                          loading="lazy"
                          className="object-contain h-14 w-14"
                        />
                      ) : (
                        <span className="text-primary font-semibold text-[10px] md:text-xs text-center leading-tight">
                          {skill.name}
                        </span>
                      )}
                    </div>
                    <span className="text-sec font-light md:text-xs text-[10px] leading-[1]  md:h-10 h-6 ">
                      {skill.name}
                    </span>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
};

export default About;
