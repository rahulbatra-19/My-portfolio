"use client";

import { motion } from "framer-motion";
import ProjectCard from "@/components/ProjectCard";
import SectionTitle from "@/components/UI/SectionTitle";
import { projects } from "@/constants/projectsList"; // Assuming you store your variants in a separate file
import {
  containerVariant,
  fadeIn,
} from "@/components/Animation/CardAnimations";

const Products = () => {
  return (
    <div className="w-full rounded-3xl bg-white p-6">
      <SectionTitle bgText="Projects" mainText="Projects" />
      <motion.p
        className="text-sec lg:text-xl text-sm font-light mb-4"
        variants={fadeIn}
      >
        Explore a curated collection of my web development projects — each built
        with a focus on performance, scalability, and real-world functionality.
        From responsive frontends to complex full-stack applications, these
        projects showcase my skills in modern technologies and creative
        problem-solving.
      </motion.p>

      <motion.div
        className="grid lg:grid-cols-2 grid-cols-1 gap-4"
        variants={containerVariant}
      >
        {projects.map((project, index) => (
          <ProjectCard project={project} index={index} key={project.name} />
        ))}
      </motion.div>
    </div>
  );
};

export default Products;
