"use client";
import { motion } from "framer-motion";
import { TbArrowElbowRight } from "react-icons/tb";
import { useState } from "react";

type AnimatedButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  buttonText: string;
};

const AnimatedButton = ({ buttonText, ...props }: AnimatedButtonProps) => {
  const [isHover, setIsHover] = useState(false);

  return (
    <button
      className="flex flex-col items-start mt-4 text-xl text-primary font-light cursor-pointer"
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
      {...props}
    >
      <motion.div className="flex items-center gap-2 relative">
        <span>{buttonText}</span>
        <TbArrowElbowRight />
      </motion.div>

      <motion.div
        className="h-[3px] bg-current mt-[2px] rounded-full"
        initial={{ width: "0%" }}
        animate={{ width: isHover ? "100%" : "30%" }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
      />
    </button>
  );
};

export default AnimatedButton;
