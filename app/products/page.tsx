"use client";

import { motion } from "framer-motion";
import ProductCard from "@/components/ProductCard";
import SectionTitle from "@/components/UI/SectionTitle";
import { products } from "@/constants/workExperience";
import { fadeIn } from "@/components/Animation/CardAnimations";
import { projects } from "@/constants/projectsList";

const Products = () => {
  const allProducts = [...projects, ...products];
  return (
    <div>
      <SectionTitle bgText="Selected work" mainText="Products" index="04" />
      <motion.p
        className="mb-8 max-w-3xl text-lg leading-8 text-sec"
        variants={fadeIn}
        initial="hidden"
        animate="show"
      >
        Products I&apos;ve built and contributed to, spanning AI-first
        e-signature workflows, LLM-powered document processing, AI-assisted CRM
        automation, mobile applications, and SaaS platforms used by hundreds of
        thousands of users.
      </motion.p>

      <div>
        {allProducts.map((product, index) => (
          <ProductCard product={product} index={index} key={product.name} />
        ))}
      </div>
    </div>
  );
};

export default Products;
