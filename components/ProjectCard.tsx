"use client";
import { useRef, useState } from "react";
import {
  TbArrowElbowRight,
  TbZoomIn,
  TbZoomOut,
  TbRestore,
  TbX,
  TbCode,
} from "react-icons/tb";
import SmallSectionTitle from "@/components/UI/SmallSectionTitle";
import { useIsMobile } from "@/components/Hooks/useIsMobile";
import { motion } from "framer-motion";
import {
  containerVariant,
  fadeIn,
  fadeInLeft,
  fadeInUp,
} from "@/components/Animation/CardAnimations";
import Image from "next/image";
type Project = {
  name: string;
  // image: string;
  tech: string[];
  about: string;
  github: string;
  liveUrl: string;
  smallImage: string;
};

type ProjectCardProps = {
  project: Project;
  index: number;
};

const ProjectCard: React.FC<ProjectCardProps> = ({ project, index }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  const [translate, setTranslate] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const startPos = useRef({ x: 0, y: 0 });
  const isMobile = useIsMobile();

  const resetZoomAndClose = () => {
    setZoom(1);
    setTranslate({ x: 0, y: 0 });
    setIsDragging(false);
    setIsModalOpen(false);
  };
  // const handleWheel = (e: React.WheelEvent) => {
  //   e.stopPropagation();
  //   e.preventDefault();

  //   setZoom((prevZoom) => {
  //     const delta = e.deltaY > 0 ? -0.25 : 0.25;
  //     const newZoom = Math.min(Math.max(prevZoom + delta, 0.5), 3); // limit zoom between 0.5x and 3x
  //     return parseFloat(newZoom.toFixed(2));
  //   });
  // };
  return (
    <>
      {isModalOpen && (
        <div
          // onWheel={handleWheel}
          className="fixed inset-0 z-50 bg-lite/50 bg-opacity-80 backdrop-blur-sm flex justify-center items-center cursor-zoom-out overflow-hidden"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full h-full flex justify-center items-center"
          >
            {/* Zoom Controls */}
            <div className="absolute bottom-4 left-0 gap-2 z-10 flex justify-center items-center w-full">
              <div className=" bg-light border-2 border-dark/10 flex justify-center items-center gap h-12 p-1 rounded-full gap-1">
                <button
                  onClick={() => {
                    setZoom(1);
                    setTranslate({ x: 0, y: 0 });
                  }}
                  className="bg-lite text-dark flex justify-center items-center text-xl w-10 h-10 rounded-full cursor-pointer"
                >
                  <TbRestore />
                </button>

                <button
                  onClick={() => setZoom((z) => Math.max(z - 0.25, 0.5))}
                  className="bg-lite text-dark flex justify-center items-center text-xl w-10 h-10 rounded-full cursor-pointer"
                >
                  <TbZoomOut />
                </button>
                <span className=" text-dark flex justify-center items-center text-base w-auto h-10 px-2">
                  {(zoom * 100).toFixed(0)}%
                </span>
                <button
                  onClick={() => setZoom((z) => Math.min(z + 0.25, 3))}
                  className="bg-lite text-dark flex justify-center items-center text-xl w-10 h-10 rounded-full cursor-pointer"
                >
                  <TbZoomIn />
                </button>
                <button
                  onClick={resetZoomAndClose}
                  className="bg-lite text-dark flex justify-center items-center text-xl w-10 h-10 rounded-full cursor-pointer"
                >
                  <TbX />
                </button>
              </div>
            </div>

            {/* Draggable Zoomable Image */}
            <div
              onMouseDown={(e) => {
                e.preventDefault();
                setIsDragging(true);
                startPos.current = { x: e.clientX, y: e.clientY };
              }}
              onMouseMove={(e) => {
                if (!isDragging) return;
                const dx = e.clientX - startPos.current.x;
                const dy = e.clientY - startPos.current.y;
                setTranslate((prev) => ({
                  x: prev.x + dx,
                  y: prev.y + dy,
                }));
                startPos.current = { x: e.clientX, y: e.clientY };
              }}
              onMouseUp={() => setIsDragging(false)}
              onMouseLeave={() => setIsDragging(false)}
              onTouchStart={(e) => {
                if (e.touches.length === 1) {
                  const touch = e.touches[0];
                  setIsDragging(true);
                  startPos.current = { x: touch.clientX, y: touch.clientY };
                }
              }}
              onTouchMove={(e) => {
                if (!isDragging || e.touches.length !== 1) return;
                const touch = e.touches[0];
                const dx = touch.clientX - startPos.current.x;
                const dy = touch.clientY - startPos.current.y;
                setTranslate((prev) => ({ x: prev.x + dx, y: prev.y + dy }));
                startPos.current = { x: touch.clientX, y: touch.clientY };
              }}
              onTouchEnd={() => setIsDragging(false)}
              className="cursor-grab active:cursor-grabbing w-full h-full flex justify-center items-center overflow-hidden"
              style={{ userSelect: "none" }}
            >
              {/* <Image
                // src={project.image}
                alt={project.name}
                style={{
                  transform: `scale(${zoom / (isMobile ? 8 : 5)}) translate(${
                    translate.x
                  }px, ${translate.y}px)`,
                  transition: isDragging
                    ? "none"
                    : "transform 0.2s ease-in-out",
                }}
                className="max-w-none max-h-none object-contain rounded-2xl pointer-events-none"
              /> */}
            </div>
          </div>
        </div>
      )}

      {/* Card */}
      <motion.div
        variants={fadeIn}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="flex flex-col justify-between"
        key={project.name}
      >
        <motion.div
          initial="hidden"
          whileInView={"show"}
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariant}
        >
          <SmallSectionTitle
            bgText={`Project ${index + 1}`}
            mainText={`Project ${index + 1}`}
          />
          <motion.div
            variants={fadeIn}
            className="w-full lg:rounded-3xl rounded-lg overflow-hidden border-lite bg-lite lg:border-8 border-2 flex justify-center items-center"
          >
            <Image
              onClick={() => setIsModalOpen(true)}
              src={project.smallImage}
              alt={project.name}
              loading="lazy"
              className="w-full hover:scale-110 cursor-zoom-in transition-all duration-300 ease-in-out aspect-[1.4] object-cover object-center"
            />
          </motion.div>
          <motion.h1
            variants={fadeInUp}
            className="xl:text-4xl lg:text-2xl text-xl text-dark font-bold mb-2 mt-4"
          >
            {project.name}
          </motion.h1>
          <motion.div
            initial="hidden"
            whileInView={"show"}
            viewport={{ once: true, amount: 0.1 }}
            variants={containerVariant}
            className="flex justify-start items-center gap-x-2 gap-y-2 flex-wrap mt-2 mb-2"
          >
            {project.tech.map((tech) => (
              <motion.span
                variants={fadeInLeft}
                key={tech}
                className="px-4 py-1 bg-lite rounded-lg lg:text-sm text-xs text-dark border-dark/20 "
              >
                {tech}
              </motion.span>
            ))}
          </motion.div>
          <motion.p
            variants={fadeInUp}
            className="xl:text-xl lg:text-lg text-base text-sec font-extralight mt-4 mb-2 leading-[1.4]"
          >
            {project.about}
          </motion.p>
        </motion.div>

        <div className="mt-2 mb-4 flex justify-start items-center lg:gap-4 gap-2">
          <button
            onClick={() => window.open(project.github, "_blank")}
            className="flex justify-center items-center lg:gap-2 gap-1 border border-dark/90 hover:bg-dark hover:text-light transition-all duration-300 ease-in-out text-dark lg:px-6 px-4 py-2.5 rounded-lg cursor-pointer"
          >
            <TbCode className="text-2xl" />
            <span>
              <span className="lg:inline-flex hidden">View</span>
              <span> Code</span>
            </span>
          </button>
          <button
            onClick={() => window.open(project.liveUrl, "_blank")}
            className="flex justify-center items-center lg:gap-2 gap-1 bg-primary/90 hover:bg-primary text-white lg:px-6 px-4 py-2.5 rounded-lg cursor-pointer transition-all duration-300 ease-in-out"
          >
            Live Project
            <TbArrowElbowRight className="text-xl" />
          </button>
        </div>
      </motion.div>
    </>
  );
};

export default ProjectCard;
