"use client";
import { motion } from "framer-motion";
import { fadeInUp } from "@/components/Animation/CardAnimations";

const AnimatedParagraph = ({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) => {
  return (
    <motion.div
      variants={fadeInUp}
      transition={{ delay: delay }}
      className={`xl:text-xl lg:text-lg text-base text-sec font-extralight ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedParagraph;
