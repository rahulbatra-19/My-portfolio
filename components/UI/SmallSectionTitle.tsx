"use client";

import React from "react";

interface SectionTitleProps {
  bgText: string;
  mainText: string;
}

const SmallSectionTitle: React.FC<SectionTitleProps> = ({
  bgText,
  mainText,
}) => {
  return (
    <div className="relative lg:h-12 h-10 mb-4">
      <span className="absolute top-0 left-0 md:text-3xl text-2xl font-bold stroke-text z-[1] select-none uppercase flex justify-start items-end lg:h-12 h-10">
        {bgText}
      </span>
      <span className="lg:h-12 h-10 absolute top-0 left-0 md:text-base text-sm font-bold z-[2] flex justify-start items-end uppercase">
        / / {mainText}
      </span>
    </div>
  );
};

export default SmallSectionTitle;
