"use client";

import { motion } from "framer-motion";
import ProductCard from "@/components/ProductCard";
import SectionTitle from "@/components/UI/SectionTitle";
import { products } from "@/constants/workExperience";
import {
  containerVariant,
  fadeIn,
} from "@/components/Animation/CardAnimations";
import { projects } from "@/constants/projectsList";

const Products = () => {
  const allProducts = [...projects, ...products];
  return (
    <div className="w-full rounded-3xl bg-light p-6">
      <SectionTitle bgText="Products" mainText="Products" />
      <motion.p
        className="text-sec lg:text-xl text-sm font-light mb-4"
        variants={fadeIn}
      >
        Products I&apos;ve built and contributed to, spanning AI-first
        e-signature workflows, LLM-powered document processing, AI-assisted CRM
        automation, mobile applications, and SaaS platforms used by hundreds of
        thousands of users.
      </motion.p>

      <motion.div
        className="grid lg:grid-cols-2 grid-cols-1 gap-4"
        variants={containerVariant}
      >
        {allProducts.map((product, index) => (
          <ProductCard product={product} index={index} key={product.name} />
        ))}
      </motion.div>
    </div>
  );
};

export default Products;
