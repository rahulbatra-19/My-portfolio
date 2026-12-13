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
        I built SheetSyncers independently. At BoloForms, I worked on
        BoloSign, its mobile app and PDFMaker.
      </motion.p>

      <section
        id="copilot"
        aria-labelledby="copilot-heading"
        className="scroll-mt-28 rounded-2xl bg-lite p-5 md:p-7 mb-6"
      >
        <p className="text-sm font-medium text-primary">SheetSyncers · Engineering case study</p>
        <h2 id="copilot-heading" className="text-dark text-2xl font-semibold mt-2">
          From a plain English request to a Pipedrive import
        </h2>
        <blockquote className="my-5 border-l-2 border-primary pl-4 text-dark">
          “Import my Pipedrive deals with the title, value and owner.”
        </blockquote>
        <ol className="grid gap-4 lg:grid-cols-3 text-sec text-sm leading-6">
          <li>
            <strong className="block text-dark">01 · Match fields</strong>
            Gemini selects from 10 tools. For this request, the backend matches
            the requested columns to fields in the connected Pipedrive account.
          </li>
          <li>
            <strong className="block text-dark">02 · Review the plan</strong>
            The backend saves the template settings. The user reviews the plan
            and chooses whether to run the import into Google Sheets.
          </li>
          <li>
            <strong className="block text-dark">03 · Check the data</strong>
            A follow-up request can flag duplicates or missing values.
            Node.js computes the results and Gemini explains them.
          </li>
        </ol>
        <p className="mt-5 text-sm text-sec leading-6">
          I kept direct cell edits separate from imports. The Copilot stages edits
          in MongoDB for 30 minutes by default. When the user clicks Apply,
          the server checks ownership, expiry and spreadsheet access before writing.
        </p>
      </section>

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
