"use client";
import { useRef, useState } from "react";
import {
  TbZoomIn,
  TbZoomOut,
  TbRestore,
  TbX,
  TbArrowElbowRight,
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
import type { Product } from "@/constants/workExperience";

type ProductCardProps = {
  product: Product;
  index: number;
};

const ProductCard: React.FC<ProductCardProps> = ({ product, index }) => {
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

  return (
    <>
      {isModalOpen && product.image && (
        <div className="fixed inset-0 z-50 bg-lite/50 bg-opacity-80 backdrop-blur-sm flex justify-center items-center cursor-zoom-out overflow-hidden">
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full h-full flex justify-center items-center"
          >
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
              <Image
                src={product.image}
                alt={product.name}
                width={1200}
                height={800}
                sizes="100vw"
                style={{
                  transform: `scale(${zoom / (isMobile ? 8 : 5)}) translate(${translate.x}px, ${translate.y}px)`,
                  transition: isDragging
                    ? "none"
                    : "transform 0.2s ease-in-out",
                }}
                className="max-w-none max-h-none object-contain rounded-2xl pointer-events-none"
              />
            </div>
          </div>
        </div>
      )}

      <motion.div
        variants={fadeIn}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className="flex flex-col justify-between"
        key={product.name}
      >
        <motion.div
          initial="hidden"
          whileInView={"show"}
          viewport={{ once: true, amount: 0.1 }}
          variants={containerVariant}
        >
          <SmallSectionTitle
            bgText={`Product ${index + 1}`}
            mainText={`Product ${index + 1}`}
          />
          <motion.div
            variants={fadeIn}
            className="w-full lg:rounded-3xl rounded-lg overflow-hidden border-lite bg-lite lg:border-8 border-2 flex justify-center items-center aspect-video"
          >
            {product.smallImage ? (
              <Image
                onClick={() => product.image && setIsModalOpen(true)}
                src={product.smallImage || ""}
                alt={product.name}
                sizes="(max-width: 1023px) 100vw, 560px"
                loading={index < 2 ? "eager" : "lazy"}
                className="w-full hover:scale-110 cursor-zoom-in transition-all duration-300 ease-in-out aspect-video object-fill object-center"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-lite to-primary/10">
                <span className="text-primary font-semibold lg:text-2xl text-lg text-center px-4">
                  {product.name}
                </span>
              </div>
            )}
          </motion.div>
          <motion.h1
            variants={fadeInUp}
            className="xl:text-4xl lg:text-2xl text-xl text-dark font-bold mb-2 mt-4"
          >
            {product.name}
          </motion.h1>
          <motion.div
            initial="hidden"
            whileInView={"show"}
            viewport={{ once: true, amount: 0.1 }}
            variants={containerVariant}
            className="flex justify-start items-center gap-x-2 gap-y-2 flex-wrap mt-2 mb-2"
          >
            {product.techStack.map((tech) => (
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
            {product.description}
          </motion.p>
          <motion.ul
            variants={fadeInUp}
            className="lg:list-disc list-none lg:pl-5 pl-1 xl:text-base text-sm text-sec font-light space-y-1"
          >
            {product.highlights.map((item, i) => (
              <li key={i} className="lg:mt-1 mt-2">
                {item}
              </li>
            ))}
          </motion.ul>
          {product.url && (
            <div className="mt-4 mb-2">
              <a
                href={product.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex justify-center items-center lg:gap-2 gap-1 bg-primary/90 hover:bg-primary text-white lg:px-6 px-4 py-2.5 rounded-lg cursor-pointer transition-all duration-300 ease-in-out"
              >
                {product.linkLabel ?? "Visit Site"}
                <TbArrowElbowRight className="text-xl" />
              </a>
            </div>
          )}
        </motion.div>
      </motion.div>
    </>
  );
};

export default ProductCard;
