"use client";

import React from "react";

interface SectionTitleProps {
  bgText: string;
  mainText: string;
}

const SectionTitle: React.FC<SectionTitleProps> = ({ bgText, mainText }) => {
  return (
    <div className="relative h-12 mb-4">
      <span className="absolute top-0 left-0 md:text-5xl text-4xl font-bold stroke-text z-[1] select-none uppercase flex justify-start items-end h-12">
        {bgText}
      </span>
      <span className="h-12 absolute top-0 left-0 md:text-2xl text-xl font-bold z-[2] flex justify-start items-end uppercase">
        / / {mainText}
      </span>
    </div>
  );
};

export default SectionTitle;
