"use client";
import { useState, useEffect, useRef } from "react";

import { TbArrowElbowRight, TbCode } from "react-icons/tb";
import { motion } from "framer-motion";
import { fadeInUp } from "@/components/Animation/CardAnimations";
import { useIsMobile } from "@/components/Hooks/useIsMobile";
import Image from "next/image";
import { Product } from "@/constants/workExperience";

type Project = {
  name: string;
  image: string;
  tech: string[];
  github: string;
  liveUrl: string;
  description: string;
  //   smallImage: string;
};

type ProjectCardProps = {
  project: Product;
  index: number;
};

const ProjectCardHome = ({ project, index }: ProjectCardProps) => {
  const isMobile = useIsMobile();
  const [showOverlay, setShowOverlay] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const handleToggle = () => {
    if (isMobile) {
      setShowOverlay(!showOverlay);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        isMobile &&
        showOverlay &&
        cardRef.current &&
        !cardRef.current.contains(event.target as Node)
      ) {
        setShowOverlay(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showOverlay, isMobile]);

  return (
    <motion.div
      ref={cardRef}
      key={index}
      className="aspect-[3/2] border-2 border-lite bg-lite rounded-xl overflow-hidden relative group"
      variants={fadeInUp}
      onClick={handleToggle}
    >
      <Image
        src={project.image || ""}
        alt={project.name}
        fill={true}
        className="w-full hover:scale-110 cursor-pointer transition-all duration-300 ease-in-out aspect-[1.4] object-cover object-center"
        fetchPriority="high"
      />

      {/* Title Overlay at Top */}
      <div className="absolute top-0 left-0 w-full bg-gradient-to-b to-dark/20 from-transparent text-white px-4 py-3 z-10 h-full flex justify-start items-end group-hover:hidden">
        <span className="bg-light text-primary rounded-md px-4 py-1 lg:text-lg text-base">
          {project.name}
        </span>
      </div>

      {/* Details Overlay */}
      <div
        className={`absolute w-full h-full backdrop-blur-sm bg-lite/80  top-0 left-0 p-4 flex justify-between flex-col items-start transition-opacity duration-300 ease-in-out z-20 ${
          isMobile
            ? showOverlay
              ? "opacity-100"
              : "opacity-0 pointer-events-none"
            : "opacity-0 group-hover:opacity-100"
        }`}
      >
        <div className="w-full">
          <h1 className="lg:text-2xl text-xl text-dark font-bold">
            {project.name}
          </h1>
          <p className="lg:text-base text-sm text-sec font-extralight mt-1 mb-2 lg:leading-[1.3] leading-[1.1]">
            {project?.description}
          </p>
        </div>

        <div className="mt-2 mb-4 flex justify-start items-center lg:gap-4 gap-2">
          {/* <button
            onClick={(e) => {
              e.stopPropagation();
              window.open(project.github, "_blank");
            }}
            className="flex justify-center items-center lg:gap-2 gap-1 border border-dark/90 hover:bg-dark hover:text-light transition-all duration-300 ease-in-out text-dark lg:px-6 px-4 py-2.5 rounded-lg cursor-pointer"
          >
            <TbCode className="text-2xl" />
            <span>
              <span className="xl:hidden lg:inline-flex hidden">View</span>
              <span> Code</span>
            </span>
          </button> */}

          <button
            onClick={(e) => {
              e.stopPropagation();
              window.open(project.url, "_blank");
            }}
            className="flex justify-center items-center lg:gap-2 gap-1 bg-primary/90 hover:bg-primary text-white lg:px-6 px-4 py-2.5 rounded-lg cursor-pointer transition-all duration-300 ease-in-out"
          >
            Live Project
            <TbArrowElbowRight className="text-xl" />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default ProjectCardHome;
