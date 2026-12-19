"use client";
import { fadeInUp } from "@/components/Animation/CardAnimations";
import SectionTitle from "@/components/UI/SectionTitle";
import { workExperience, workExperienceData } from "@/constants/workExperience";
import { motion } from "framer-motion";

const Experience = () => {
  return (
    <div>
      <SectionTitle bgText="Career" mainText="Experience" index="03" />

      <div className="mb-16 grid grid-cols-2 gap-px bg-[var(--line)] md:grid-cols-4">
        {workExperienceData.map(({ title, desc }) => (
          <motion.div
            key={title}
            variants={fadeInUp}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true, amount: 0.2 }}
            className="bg-page px-4 py-8 md:px-6"
          >
            <p className="font-display text-5xl md:text-6xl">
              {desc}
              <span className="text-primary">+</span>
            </p>
            <p className="mt-3 text-[11px] uppercase tracking-[0.2em] text-sec">
              {title}
            </p>
          </motion.div>
        ))}
      </div>

      {workExperience.map((exp) => (
        <motion.section
          key={exp.company}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
          variants={fadeInUp}
        >
          <div className="grid gap-8 border-t border-[var(--line)] py-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <p className="text-[11px] uppercase tracking-[0.22em] text-primary">
                Current role
              </p>
              <h2 className="font-display mt-4 text-4xl md:text-5xl">
                {exp.company}
              </h2>
              <p className="mt-4 text-lg">{exp.role}</p>
              <p className="mt-2 text-sm text-sec">
                {exp.duration} · {exp.location}
              </p>
            </div>
            <div className="lg:col-span-8">
              <p className="text-lg leading-8 text-sec">{exp.overview}</p>
              <ul className="mt-8 grid gap-4 md:grid-cols-2">
                {exp.achievements.map((item) => (
                  <li
                    key={item}
                    className="border-t border-[var(--line)] pt-4 text-sm leading-6 text-sec"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6">
            <p className="mb-8 text-[11px] uppercase tracking-[0.24em] text-sec">
              Products from this role
            </p>
            <div className="space-y-12">
              {exp.products.map((product, productIndex) => (
                <article
                  key={product.name}
                  className="grid gap-6 border-t border-[var(--line)] pt-8 lg:grid-cols-12"
                >
                  <div className="lg:col-span-4">
                    <p className="text-xs tracking-[0.2em] text-sec">
                      {String(productIndex + 1).padStart(2, "0")}
                    </p>
                    {product.url ? (
                      <a
                        href={product.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-display mt-3 block text-3xl hover:text-primary"
                      >
                        {product.name}
                      </a>
                    ) : (
                      <h3 className="font-display mt-3 text-3xl">
                        {product.name}
                      </h3>
                    )}
                    {product.url && (
                      <a
                        href={product.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-4 inline-block text-xs uppercase tracking-[0.18em] text-primary"
                      >
                        {product.linkLabel ?? "Visit Site"} →
                      </a>
                    )}
                  </div>
                  <div className="lg:col-span-8">
                    <p className="text-sec">{product.description}</p>
                    <ul className="mt-5 space-y-3">
                      {product.highlights.map((item) => (
                        <li
                          key={item}
                          className="text-sm leading-7 text-sec"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-5 text-xs uppercase tracking-[0.16em] text-sec">
                      {product.techStack.join("  ·  ")}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </motion.section>
      ))}
    </div>
  );
};

export default Experience;
