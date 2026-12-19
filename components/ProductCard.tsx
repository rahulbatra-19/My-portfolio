"use client";
import { useRef, useState } from "react";
import { TbZoomIn, TbZoomOut, TbRestore, TbX } from "react-icons/tb";
import { useIsMobile } from "@/components/Hooks/useIsMobile";
import { motion } from "framer-motion";
import { fadeInUp } from "@/components/Animation/CardAnimations";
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
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-page/80 backdrop-blur-sm">
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-full w-full items-center justify-center"
          >
            <div className="absolute bottom-4 left-0 z-10 flex w-full items-center justify-center gap-2">
              <div className="flex h-12 items-center gap-1 rounded-full border border-[var(--line)] bg-light p-1">
                <button
                  onClick={() => {
                    setZoom(1);
                    setTranslate({ x: 0, y: 0 });
                  }}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-lite text-dark cursor-pointer"
                >
                  <TbRestore />
                </button>
                <button
                  onClick={() => setZoom((z) => Math.max(z - 0.25, 0.5))}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-lite text-dark cursor-pointer"
                >
                  <TbZoomOut />
                </button>
                <span className="flex h-10 items-center px-2 text-base text-dark">
                  {(zoom * 100).toFixed(0)}%
                </span>
                <button
                  onClick={() => setZoom((z) => Math.min(z + 0.25, 3))}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-lite text-dark cursor-pointer"
                >
                  <TbZoomIn />
                </button>
                <button
                  onClick={resetZoomAndClose}
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-lite text-dark cursor-pointer"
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
              className="flex h-full w-full cursor-grab items-center justify-center overflow-hidden active:cursor-grabbing"
              style={{ userSelect: "none" }}
            >
              <Image
                src={product.image}
                alt={product.name}
                width={1200}
                height={800}
                style={{
                  transform: `scale(${zoom / (isMobile ? 8 : 5)}) translate(${translate.x}px, ${translate.y}px)`,
                  transition: isDragging
                    ? "none"
                    : "transform 0.2s ease-in-out",
                }}
                className="pointer-events-none max-h-none max-w-none object-contain"
              />
            </div>
          </div>
        </div>
      )}

      <motion.article
        variants={fadeInUp}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.12 }}
        className="border-t border-[var(--line)] py-12"
      >
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-sec">
              Product {String(index + 1).padStart(2, "0")}
            </p>
            <h2 className="font-display mt-3 text-4xl md:text-6xl">
              {product.name}
            </h2>
          </div>
          {product.url && (
            <a
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs uppercase tracking-[0.18em] text-primary"
            >
              {product.linkLabel ?? "Visit Site"} →
            </a>
          )}
        </div>

        <button
          type="button"
          onClick={() => product.image && setIsModalOpen(true)}
          className="relative mb-8 block aspect-[16/9] w-full overflow-hidden bg-lite cursor-zoom-in"
        >
          {product.smallImage || product.image ? (
            <Image
              src={product.smallImage || product.image || ""}
              alt={product.name}
              fill
              sizes="100vw"
              className="object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <span className="font-display text-4xl">{product.name}</span>
            </div>
          )}
        </button>

        <div className="grid gap-10 lg:grid-cols-12">
          <p className="text-lg leading-8 text-sec lg:col-span-5">
            {product.description}
          </p>
          <div className="lg:col-span-7">
            <ul className="space-y-4">
              {product.highlights.map((item) => (
                <li
                  key={item}
                  className="border-t border-[var(--line)] pt-4 text-sm leading-7 text-sec md:text-base"
                >
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-8 text-xs uppercase tracking-[0.16em] text-sec">
              {product.techStack.join("  ·  ")}
            </p>
          </div>
        </div>
      </motion.article>
    </>
  );
};

export default ProductCard;
