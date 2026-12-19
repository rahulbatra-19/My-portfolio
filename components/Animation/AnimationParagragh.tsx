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
      transition={{ delay }}
      className={`text-base leading-7 text-sec md:text-lg ${className}`}
    >
      {children}
    </motion.div>
  );
};

export default AnimatedParagraph;
