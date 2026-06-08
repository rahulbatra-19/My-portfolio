"use client";
import { TbDownload, TbPointFilled } from "react-icons/tb";
import { motion } from "framer-motion";
import socialLinks from "../constants/socialConsts";
import AnimatedButton from "@/components/UI/AnimatedButton";
import { workExperience } from "@/constants/workExperience";
import {
  containerVariant,
  fadeInLeft,
  fadeInUp,
} from "@/components/Animation/CardAnimations";
import { topTools } from "@/constants/aboutConsts";
import mypicture from "@/assets/MyPicture.png";
import { projects } from "@/constants/projectsList";
import ProjectCardHome from "@/components/ProjectCardHome";
import Image from "next/image";
import { useRouter } from "next/navigation";

const MotionCard = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => (
  <motion.div
    className={`bg-white p-6 rounded-3xl ${className}`}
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
  return (
    <div className="grid xl:grid-cols-3 lg:grid-cols-2 md:grid-cols-2 grid-cols-1 gap-4">
      {/* Profile Card */}
      <MotionCard className="row-span-2">
        <div className="flex items-center justify-center rounded-xl bg-lite aspect-square overflow-hidden">
          <Image
            src={mypicture}
            alt="Rahul Batra"
            className="w-full h-full object-cover"
            width={100}
            height={100}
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
            Passionate Full Stack Developer & Product Designer with 2 years of
            experience, delivering innovative solutions.
          </motion.p>
        </div>
        <button
          className="px-8 py-3 bg-primary text-light rounded-lg cursor-pointer mb-4 flex justify-center items-center gap-2"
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
                <p className="mt-2 text-sec text-sm font-light">{exp.desc}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </MotionCard>

      {/* Recent Projects */}
      <MotionCard className="row-span-2">
        <SectionHeading title="Recent Projects" />
        <motion.div
          variants={containerVariant}
          className="mt-4 flex flex-col gap-4"
        >
          {projects.slice(0, 2).map((project, idx) => (
            <ProjectCardHome project={project} index={idx} key={idx} />
          ))}
        </motion.div>
        <AnimatedButton
          buttonText="All Projects"
          onClick={() => router.push("/projects")}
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
