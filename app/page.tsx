"use client";
import {
  TbCopy,
  TbCopyCheckFilled,
  TbDownload,
  TbMail,
  TbPointFilled,
} from "react-icons/tb";
import { motion } from "framer-motion";
import socialLinks from "../constants/socialConsts";
import AnimatedButton from "@/components/UI/AnimatedButton";
import { products, workExperience } from "@/constants/workExperience";
import {
  containerVariant,
  fadeInLeft,
  fadeInUp,
} from "@/components/Animation/CardAnimations";
import { topTools } from "@/constants/aboutConsts";
import mypicture from "@/assets/MyPicture.png";
import { projects } from "@/constants/projectsList";
import ProjectCardHome from "@/components/ProjectCardHome";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

const MotionCard = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <motion.div
    className={`bg-light p-6 rounded-3xl ${className}`}
    variants={containerVariant}
    initial="hidden"
    whileInView="show"
    viewport={{ once: true, amount: 0.1 }}
  >
    {children}
  </motion.div>
);

const SectionHeading = ({ title }: { title: string }) => (
  <h1 className="text-2xl font-semibold">{title}</h1>
);

const Home = () => {
  const router = useRouter();
  const [isCopied, setIsCopied] = useState(false);
  const handleCopyEmail = () => {
    navigator.clipboard.writeText("rahul@sheetsyncers.com");
    setIsCopied(true);
    setTimeout(() => {
      setIsCopied(false);
    }, 2000);
  };
  const allProducts = [...projects, ...products];
  return (
    <div className="grid xl:grid-cols-3 lg:grid-cols-2 md:grid-cols-2 grid-cols-1 gap-4">
      {/* Profile Card */}
      <MotionCard className="row-span-2">
        <div className="flex items-center justify-center rounded-xl bg-lite aspect-square overflow-hidden">
          <Image
            src={mypicture}
            alt="Rahul Batra"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="my-4">
          <motion.h1 variants={fadeInUp} className="text-3xl font-bold">
            Rahul Batra
          </motion.h1>
          <motion.p
            variants={fadeInUp}
            className="text-sec text-base font-light leading-5 mt-1"
          >
            <strong className="block font-medium text-dark mb-2">
              Full Stack Engineer · Applied AI
            </strong>
            I have 3+ years of experience building SaaS and mobile apps.
            I built SheetSyncers to bring CRM data into Google Sheets.
          </motion.p>
        </div>
        <div className="flex gap-2 w-full">
          <button
            className="px-4 py-3 bg-primary text-white rounded-lg cursor-pointer mb-4 flex justify-center items-center gap-2"
            onClick={() =>
              window.open(
                "https://drive.google.com/file/d/1gpxhYiZsTqVYs3QWdG1wxlNRjbDLer5b/view?usp=drive_link",
                "_blank",
              )
            }
          >
            Download CV
            <TbDownload className="text-xl" />
          </button>
          <button
            className="px-4 py-3 bg-light text-dark rounded-lg cursor-pointer mb-4 flex justify-center items-center gap-2 border border-dark flex-1"
            onClick={handleCopyEmail}
          >
            {isCopied ? "Copied" : "Copy Email"}
            {isCopied ? (
              <TbCopyCheckFilled className="text-xl" />
            ) : (
              <TbCopy className="text-xl" />
            )}
          </button>
        </div>

        <div className="flex gap-2 mt-2">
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
      </MotionCard>

      {/* Work Experience */}
      <MotionCard>
        <SectionHeading title="Work Experience" />
        <motion.div variants={containerVariant} className="mt-4">
          {workExperience.slice(0, 2).map((exp, index) => (
            <motion.div
              key={index}
              className="flex gap-4 mt-4"
              variants={fadeInUp}
            >
              <div className="flex flex-col items-center">
                <div className="border-3 border-lite rounded-full">
                  <TbPointFilled className="text-primary text-lg" />
                </div>
                <div className="h-full w-[3px] bg-lite rounded-b-full" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{exp.role}</h3>
                <div className="text-sm text-primary">
                  {exp.company}{" "}
                  <span className="text-sm text-sec">/ {exp.duration}</span>
                </div>
                {/* <p className="mt-2 text-sec text-sm font-light">{exp.desc}</p> */}
                <ul className="mt-2 text-sec text-sm font-light">
                  {exp.achievements.map((achievement) => (
                    <li key={achievement} className="list-disc list-inside">
                      {achievement}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </MotionCard>

      {/* Recent Projects */}
      <MotionCard className="row-span-2">
        <SectionHeading title="Recent Products" />
        <motion.div
          variants={containerVariant}
          className="mt-4 flex flex-col gap-4"
        >
          {allProducts.slice(0, 2).map((project, idx) => (
            <ProjectCardHome project={project} index={idx} key={idx} />
          ))}
        </motion.div>
        <Link
          href="/products#copilot"
          className="block mt-4 text-primary underline underline-offset-4"
        >
          How I built the SheetSyncers AI Copilot →
        </Link>
        <AnimatedButton
          buttonText="All Products"
          onClick={() => router.push("/products")}
        />
      </MotionCard>

      {/* Skills */}
      <MotionCard>
        <SectionHeading title="Tools & Technologies" />
        <motion.div
          variants={containerVariant}
          initial="hidden"
          animate="show"
          className="grid grid-cols-4 gap-3 mt-4 w-full"
        >
          {topTools.map((tool) => (
            <motion.div
              key={tool.name}
              className="bg-lite rounded-xl flex items-center justify-center aspect-square"
              variants={fadeInUp}
            >
              <Image
                src={tool.image}
                alt={tool.name}
                className="w-full h-full"
                width={100}
                height={100}
              />
            </motion.div>
          ))}
        </motion.div>
        <AnimatedButton
          buttonText="All Skills"
          onClick={() => router.push("/about")}
        />
      </MotionCard>
    </div>
  );
};

export default Home;
