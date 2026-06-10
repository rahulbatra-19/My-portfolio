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
import { aboutData, skillsData } from "@/constants/aboutConsts";
import { workExperience } from "@/constants/workExperience";
import { TbDownload, TbPointFilled } from "react-icons/tb";
import mypicture from "@/assets/MyPicture.png";
import { useRouter } from "next/navigation";
import Image from "next/image";

const About = () => {
  const router = useRouter();

  return (
    <>
      <div className="w-full rounded-3xl bg-white p-6">
        <SectionTitle bgText="About Me" mainText="About Me" />

        <motion.div className="grid lg:grid-cols-3 grid-cols-1 gap-6">
          {/* Left Column - Image & Socials */}
          <motion.div
            className="col-span-1"
            initial="hidden"
            animate="show"
            variants={containerVariant}
          >
            <div className="aspect-square bg-lite/50 rounded-full overflow-hidden flex justify-center items-center">
              <Image
                src={mypicture}
                alt="Rahul Batra"
                fetchPriority="high"
                className="w-full h-full rounded-full object-cover"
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
          </motion.div>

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
                <h2>Software Engineer</h2>
              </div>
            </motion.div>

            <motion.div variants={containerVariant}>
              <AnimatedParagraph>
                I&apos;m a Full Stack Engineer with 2.5+ years of experience
                building SaaS products, integrations, and mobile applications.
              </AnimatedParagraph>

              <AnimatedParagraph className="mt-4">
                Since joining{" "}
                <span
                  className="inline-block text-primary underline-offset-4 underline cursor-pointer"
                  onClick={() => window.open("https://bolosign.com", "_blank")}
                >
                  BoloSign
                </span>{" "}
                , I&apos;ve worked across the entire stack, shipping 200+
                production features, building CRM and cloud-storage
                integrations, and contributing to products used by over 400,000
                users. I&apos;ve also helped build a React Native application
                from scratch that has reached 50,000+ downloads across iOS and
                Android.
              </AnimatedParagraph>

              <AnimatedParagraph className="mt-4">
                To see my recent work and projects, please visit my Outside of
                work, I enjoy building products of my own. I created{" "}
                <span
                  className="inline-block text-primary underline-offset-4 underline cursor-pointer"
                  onClick={() =>
                    window.open("https://sheetsyncers.com", "_blank")
                  }
                >
                  SheetSyncers
                </span>
                , a CRM-to-Google Sheets synchronization platform and Google
                Workspace Add-on, where I handled everything from development
                and deployment to infrastructure and customer support.
              </AnimatedParagraph>
              <AnimatedParagraph className="mt-4">
                I enjoy solving real-world problems, learning new technologies,
                and taking products from idea to production.
              </AnimatedParagraph>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="w-full flex justify-end items-center my-6"
            >
              <button
                className="px-8 py-3 bg-primary text-light rounded-lg cursor-pointer flex justify-center items-center gap-2"
                onClick={() =>
                  window.open(
                    "https://drive.google.com/file/d/1AvYBkypp6vja9ohgmGwFKfseZKNleTZj/view?usp=sharing",
                    "_blank",
                  )
                }
              >
                Download CV
                <TbDownload className="text-xl" />
              </button>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
      <motion.div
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
            className="flex flex-col gap-2 bg-white p-6 lg:py-16 rounded-3xl xl:aspect-square lg:aspect-auto aspect-square justify-center items-center"
          >
            <p className="text-sec  font-bold tracking-wide w-full flex justify-center items-center xl:text-8xl md:text-9xl text-5xl stroke-text2">
              {desc} <span className="font-extralight">+</span>
            </p>
            <h3 className="text-dark/80  font-semibold uppercase lg:text-xl text-base text-center px-2 leading-5">
              {title}
            </h3>
          </motion.div>
        ))}
      </motion.div>
      <div className="w-full rounded-3xl bg-white p-6 mt-6">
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
                    <div className="aspect-square w-full bg-white rounded-xl flex justify-center items-center">
                      <Image
                        src={skill.image}
                        alt={skill.name}
                        loading="lazy"
                        className="object-contain h-14"
                      />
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
      <div className="w-full rounded-3xl bg-white p-6 mt-6 ">
        <SectionTitle bgText="Experience" mainText="Experience" />
        <motion.div variants={containerVariant} className="mt-4">
          {workExperience.map((exp, index) => (
            <motion.div
              key={index}
              className="flex xl:gap-4 gap-2 my-8"
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeInUp}
            >
              {/* Timeline Indicator */}
              <div className="flex flex-col items-center">
                <div className="border-3 border-lite rounded-full">
                  <TbPointFilled className="text-primary text-lg" />
                </div>
                <div className="h-full w-[3px] bg-lite rounded-b-full" />
              </div>

              {/* Experience Content */}
              <div className="flex-1 ">
                <h3 className="font-semibold lg:text-2xl text-lg">
                  {exp.role}
                </h3>
                <div className="lg:text-base text-xs text-primary">
                  {exp.company}
                  <span className=" text-sec"> / {exp.duration}</span>
                </div>
                <div className="text-xs text-sec/70 mt-0.5">{exp.location}</div>

                {/* Responsibilities List */}
                <ul className="lg:list-disc list-none lg:pl-5 pl-1 lg:mt-2 xl:text-base text-sm text-sec font-light space-y-1">
                  {exp.responsibilities.map((item, i) => (
                    <li key={i} className="lg:mt-1 mt-3">
                      {item}
                    </li>
                  ))}
                </ul>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mt-3">
                  {exp.techStack.map((tech, i) => (
                    <span
                      key={i}
                      className="lg:px-5 px-3 py-0.5 lg:text-sm text-xs rounded-full  text-dark/80 border border-dark/40"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </>
  );
};

export default About;
