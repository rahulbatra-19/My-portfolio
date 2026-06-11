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
    <div className="w-full rounded-3xl bg-white p-6 mt-6">
      <SectionTitle bgText="Experience" mainText="Experience" />

      <motion.div
        variants={containerVariant}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.2 }}
        className="grid xl:grid-cols-4 lg:grid-cols-2 grid-cols-2 lg:gap-6 gap-4 mt-6"
      >
        {workExperienceData.map(({ title, desc }) => (
          <motion.div
            key={title}
            variants={fadeInUp}
            className="flex flex-col gap-2 bg-white p-6 lg:py-14 rounded-3xl xl:aspect-square lg:aspect-auto aspect-square justify-center items-center"
          >
            <p className="text-sec font-bold tracking-wide w-full flex justify-center items-center xl:text-8xl md:text-9xl text-5xl stroke-text2">
              {desc}
              <span className="font-extralight">+</span>
            </p>
            <h3 className="text-dark/80 font-semibold uppercase lg:text-xl text-base text-center px-2 leading-5">
              {title}
            </h3>
          </motion.div>
        ))}
      </motion.div>

      <div className="h-px bg-lite my-10" />

      <motion.div variants={containerVariant} className="mt-2">
        {workExperience.map((exp, index) => (
          <motion.div
            key={index}
            className="flex xl:gap-6 gap-3"
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.15 }}
            variants={fadeInUp}
          >
            <div className="flex flex-col items-center pt-2">
              <div className="border-3 border-lite rounded-full bg-white">
                <TbPointFilled className="text-primary text-lg" />
              </div>
              <div className="h-full w-[3px] bg-lite rounded-b-full mt-1" />
            </div>

            <div className="flex-1 pb-10">
              <div className="rounded-2xl border border-lite bg-linear-to-br from-lite/60 to-white p-5 lg:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="font-semibold lg:text-2xl text-lg text-dark">
                      {exp.role}
                    </h3>
                    <div className="lg:text-base text-sm text-primary mt-1">
                      {exp.company}
                      <span className="text-sec"> / {exp.duration}</span>
                    </div>
                    <div className="text-xs text-sec/70 mt-1">
                      {exp.location}
                    </div>
                  </div>
                  <span className="inline-flex items-center rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                    Current Role
                  </span>
                </div>

                <p className="lg:mt-4 mt-3 xl:text-base text-sm text-sec font-light leading-relaxed border-t border-lite pt-4">
                  {exp.overview}
                </p>
              </div>

              <div className="mt-8">
                <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-4">
                  Key Achievements
                </h4>
                <ul className="grid lg:grid-cols-2 grid-cols-1 gap-3">
                  {exp.achievements.map((item, i) => (
                    <li
                      key={i}
                      className="flex gap-3 rounded-xl bg-lite/70 px-4 py-3 text-sm text-sec font-light leading-relaxed"
                    >
                      <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10">
                <h4 className="text-xs font-semibold uppercase tracking-[0.2em] text-primary mb-5">
                  Products
                </h4>
                <div className="space-y-5">
                  {exp.products.map((product, productIndex) => (
                    <motion.div
                      key={product.name}
                      initial="hidden"
                      whileInView="show"
                      viewport={{ once: true, amount: 0.1 }}
                      variants={fadeInUp}
                      transition={{ delay: productIndex * 0.05 }}
                      className="group rounded-2xl border border-lite bg-white p-5 lg:p-6 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300 border-l-4 border-l-primary"
                    >
                      <div className="flex flex-wrap items-start justify-between gap-4">
                        <div className="flex-1 min-w-0">
                          {product.url ? (
                            <a
                              href={product.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 font-semibold lg:text-xl text-lg text-dark hover:text-primary transition-colors duration-200"
                            >
                              {product.name}
                              <TbExternalLink className="text-base shrink-0 opacity-60 group-hover:opacity-100" />
                            </a>
                          ) : (
                            <h5 className="font-semibold lg:text-xl text-lg text-dark">
                              {product.name}
                            </h5>
                          )}
                          <p className="mt-2 xl:text-sm text-xs text-sec font-light leading-relaxed">
                            {product.description}
                          </p>
                        </div>

                        {product.url && (
                          <a
                            href={product.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 shrink-0 rounded-lg border border-dark/10 bg-lite px-4 py-2.5 text-sm text-dark hover:bg-primary hover:text-light hover:border-primary transition-all duration-300"
                          >
                            {product.linkLabel ?? "Visit Site"}
                            <TbArrowElbowRight className="text-lg" />
                          </a>
                        )}
                      </div>

                      <ul className="mt-5 space-y-2.5 border-t border-lite pt-5">
                        {product.highlights.map((item, i) => (
                          <li
                            key={i}
                            className="flex gap-3 xl:text-sm text-xs text-sec font-light leading-relaxed"
                          >
                            <span className="text-primary/70 shrink-0">—</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="flex flex-wrap gap-2 mt-5 pt-1">
                        {product.techStack.map((tech, i) => (
                          <span
                            key={i}
                            className="lg:px-4 px-3 py-1 lg:text-xs text-[11px] rounded-full text-dark/80 bg-lite border border-dark/10"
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
