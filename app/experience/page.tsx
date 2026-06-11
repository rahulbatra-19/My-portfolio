"use client";
import {
  containerVariant,
  fadeInUp,
} from "@/components/Animation/CardAnimations";

import SectionTitle from "@/components/UI/SectionTitle";
import { workExperience, workExperienceData } from "@/constants/workExperience";
import { motion } from "framer-motion";
import {
  TbArrowElbowRight,
  TbExternalLink,
  TbPointFilled,
} from "react-icons/tb";

const Experience = () => {
  return (
    <div className="w-full rounded-2xl sm:rounded-3xl bg-white p-4 sm:p-6 mt-4 sm:mt-6 overflow-hidden">
      <SectionTitle bgText="Experience" mainText="Experience" />

      <motion.div
        variants={containerVariant}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-6 mt-4 sm:mt-6"
      >
        {workExperienceData.map(({ title, desc }) => (
          <motion.div
            key={title}
            variants={fadeInUp}
            className="flex flex-col gap-1 sm:gap-2 bg-white p-3 sm:p-5 lg:p-6 lg:py-14 rounded-2xl sm:rounded-3xl min-h-[108px] sm:min-h-[140px] lg:min-h-0 xl:aspect-square lg:aspect-auto justify-center items-center"
          >
            <p className="text-sec font-bold tracking-wide w-full flex justify-center items-center text-3xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl stroke-text2 leading-none">
              {desc}
              <span className="font-extralight">+</span>
            </p>
            <h3 className="text-dark/80 font-semibold uppercase text-[10px] sm:text-xs md:text-sm lg:text-base xl:text-lg text-center px-1 sm:px-2 leading-tight sm:leading-snug">
              {title}
            </h3>
          </motion.div>
        ))}
      </motion.div>

      <div className="h-px bg-lite my-6 sm:my-10" />

      <motion.div variants={containerVariant} className="mt-2">
        {workExperience.map((exp, index) => (
          <motion.div
            key={index}
            className="flex gap-2 sm:gap-3 lg:gap-6 min-w-0"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={fadeInUp}
          >
            <div className="hidden sm:flex flex-col items-center pt-1 sm:pt-2 shrink-0">
              <div className="border-3 border-lite rounded-full bg-white">
                <TbPointFilled className="text-primary text-base sm:text-lg" />
              </div>
              <div className="h-full w-[2px] sm:w-[3px] bg-lite rounded-b-full mt-1" />
            </div>

            <div className="flex-1 min-w-0 pb-6 sm:pb-10">
              <div className="rounded-xl sm:rounded-2xl border border-lite bg-linear-to-br from-lite/60 to-white p-4 sm:p-5 lg:p-6">
                <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-start sm:justify-between gap-2 sm:gap-3">
                  <div className="min-w-0">
                    <h3 className="font-semibold text-base sm:text-lg lg:text-2xl text-dark leading-snug">
                      {exp.role}
                    </h3>
                    <div className="text-xs sm:text-sm lg:text-base text-primary mt-1 break-words">
                      {exp.company}
                      <span className="text-sec"> / {exp.duration}</span>
                    </div>
                    <div className="text-[11px] sm:text-xs text-sec/70 mt-1">
                      {exp.location}
                    </div>
                  </div>
                  <span className="self-start inline-flex items-center rounded-full bg-primary/10 px-2.5 sm:px-3 py-1 text-[10px] sm:text-xs font-medium text-primary whitespace-nowrap">
                    Current Role
                  </span>
                </div>

                <p className="mt-3 sm:mt-4 text-xs sm:text-sm lg:text-base text-sec font-light leading-relaxed border-t border-lite pt-3 sm:pt-4">
                  {exp.overview}
                </p>
              </div>

              <div className="mt-6 sm:mt-8">
                <h4 className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.2em] text-primary mb-3 sm:mb-4">
                  Key Achievements
                </h4>
                <ul className="grid lg:grid-cols-2 grid-cols-1 gap-2 sm:gap-3">
                  {exp.achievements.map((item, i) => (
                    <li
                      key={i}
                      className="flex gap-2.5 sm:gap-3 rounded-lg sm:rounded-xl bg-lite/70 px-3 sm:px-4 py-2.5 sm:py-3 text-xs sm:text-sm text-sec font-light leading-relaxed"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span className="min-w-0">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 sm:mt-10">
                <h4 className="text-[10px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.2em] text-primary mb-4 sm:mb-5">
                  Products
                </h4>
                <div className="space-y-4 sm:space-y-5">
                  {exp.products.map((product, productIndex) => (
                    <motion.div
                      key={product.name}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true, amount: 0.1 }}
                      variants={fadeInUp}
                      transition={{ delay: productIndex * 0.05 }}
                      className="group rounded-xl sm:rounded-2xl border border-lite bg-white p-4 sm:p-5 lg:p-6 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 border-l-4 border-l-primary min-w-0"
                    >
                      <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-start sm:justify-between gap-3 sm:gap-4">
                        <div className="flex-1 min-w-0">
                          {product.url ? (
                            <a
                              href={product.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex flex-wrap items-center gap-1.5 sm:gap-2 font-semibold text-base sm:text-lg lg:text-xl text-dark hover:text-primary transition-colors duration-200 break-words"
                            >
                              {product.name}
                              <TbExternalLink className="text-sm sm:text-base shrink-0 opacity-60 group-hover:opacity-100" />
                            </a>
                          ) : (
                            <h5 className="font-semibold text-base sm:text-lg lg:text-xl text-dark break-words">
                              {product.name}
                            </h5>
                          )}
                          <p className="mt-2 text-xs sm:text-sm text-sec font-light leading-relaxed">
                            {product.description}
                          </p>
                        </div>

                        {product.url && (
                          <a
                            href={product.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 w-full sm:w-auto shrink-0 rounded-lg border border-dark/10 bg-lite px-3.5 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm text-dark hover:bg-primary hover:text-light hover:border-primary transition-all duration-300"
                          >
                            <span className="truncate">
                              {product.linkLabel ?? "Visit Site"}
                            </span>
                            <TbArrowElbowRight className="text-base sm:text-lg shrink-0" />
                          </a>
                        )}
                      </div>

                      <ul className="mt-4 sm:mt-5 space-y-2 sm:space-y-2.5 border-t border-lite pt-4 sm:pt-5">
                        {product.highlights.map((item, i) => (
                          <li
                            key={i}
                            className="flex gap-2 sm:gap-3 text-xs sm:text-sm text-sec font-light leading-relaxed"
                          >
                            <span className="text-primary/70 shrink-0">—</span>
                            <span className="min-w-0">{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-1.5 sm:gap-2 mt-4 sm:mt-5 pt-1">
                        {product.techStack.map((tech, i) => (
                          <span
                            key={i}
                            className="px-2.5 sm:px-3 lg:px-4 py-0.5 sm:py-1 text-[10px] sm:text-xs rounded-full text-dark/80 bg-lite border border-dark/10"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

export default Experience;
