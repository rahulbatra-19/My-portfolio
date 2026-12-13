"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import SectionTitle from "@/components/UI/SectionTitle";
import {
  containerVariant,
  fadeIn,
  fadeInUp,
} from "@/components/Animation/CardAnimations";
import { TbBulb, TbMail, TbMapPin, TbMessage } from "react-icons/tb";
import ShrinkingBar from "@/components/UI/ShrinkingBar";
const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState("");
  const [isSending, setIsSending] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);
    const endpoint = "/api/contact";

    try {
      const res = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.error || "Failed to submit");
      }
      setIsSubmitted(true);
      setFormData({ fullName: "", email: "", message: "" });
      setError("");

      setTimeout(() => setIsSubmitted(false), 3000); // Auto-close modal
    } catch (error) {
      console.error("Error submitting form:", error);
      setError("Something went wrong. Please try again.");
    } finally {
      setIsSending(false);
    }
  };

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        modalRef.current &&
        !modalRef.current.contains(event.target as Node)
      ) {
        setIsSubmitted(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="w-full rounded-3xl bg-light p-6 pb-8">
      <SectionTitle bgText="Contact" mainText="Contact" />
      <motion.div
        variants={containerVariant}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-8"
      >
        {/* Left Side - Info Section */}
        <motion.div
          className="flex flex-col justify-start rounded-xl lg:bg-lite/50 bg-light lg:p-6 p-0"
          variants={containerVariant}
        >
          <h2 className="text-3xl font-bold">
            Let&apos;s build Something Great Together
          </h2>
          <motion.p
            className="text-sm lg:text-lg text-dark/90 font-light leading-[1.4] mt-4"
            variants={fadeInUp}
          >
            I&apos;m always interested in discussing new opportunities across AI
            engineering, LLM applications, RAG systems, SaaS products,
            integrations, and mobile applications.
          </motion.p>
          <motion.p
            className="text-sm lg:text-lg text-dark/90 leading-[1.4] font-light mt-2"
            variants={fadeInUp}
          >
            Whether you have a role, project, or just want to connect, feel free
            to reach out.
          </motion.p>
          <motion.p
            className="text-sm lg:text-lg text-dark/90 leading-[1.4] font-light mt-2"
            variants={fadeInUp}
          >
            If you&apos;re hiring, building something interesting, or simply
            want to chat about technology, I&apos;d love to hear from you.
          </motion.p>
          <motion.p
            className="text-sm lg:text-lg text-dark/80 leading-[1.4] font-light mt-2 flex flex-col gap-1"
            variants={fadeInUp}
          >
            <span className="font-bold">Open to:</span>{" "}
            <span className="font-bold">✓ AI + Full Stack Engineering Roles</span>{" "}
            <span className="font-bold">✓ LLM, RAG & Generative AI Products</span>{" "}
            <span className="font-bold">✓ SaaS & Product Development</span>{" "}
            <span className="font-bold">✓ Mobile App Development</span>{" "}
            <span className="font-bold">
              ✓ Contract & Freelance Opportunities
            </span>
          </motion.p>
          <motion.div
            className="text-sm lg:text-lg text-dark  space-y-2 my-3"
            variants={fadeInUp}
          >
            <p className="flex items-center justify-start gap-2">
              <TbMail className="lg:text-2xl text-xl" />
              <span>rahul@sheetsyncers.com</span>
            </p>
            <p className="flex items-center justify-start gap-2">
              <TbMapPin className="lg:text-2xl text-xl" />
              <span>Delhi NCR, India</span>
            </p>
            <p className="flex items-center justify-start gap-2">
              <TbBulb className="lg:text-2xl text-xl" />
              <span>AI + Full Stack Engineer</span>
            </p>
          </motion.div>
          <motion.p
            className="text-sm lg:text-lg text-dark/80 mt-2 leading-[1.4] font-light"
            variants={fadeInUp}
          >
            I typically respond within 24–48 hours. If it&apos;s something
            urgent or time-sensitive, just mention that in the message.
          </motion.p>
          <motion.p
            className="text-xs lg:text-sm text-primary mt-2"
            variants={fadeIn}
          >
            — Rahul Batra
          </motion.p>
        </motion.div>

        {/* Right Side - Form */}
        <motion.form
          onSubmit={handleSubmit}
          className="space-y-4"
          variants={containerVariant}
        >
          <h2 className="text-3xl font-bold">Get In Touch</h2>
          <motion.div variants={fadeInUp}>
            <label className="block lg:text-lg text-sm font-light  text-sec/80">
              Full Name *
            </label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              className="mt-1 px-4 py-3 w-full border border-sec/30 rounded-xl outline-none focus:border-sec/80 tracking-wide lg:text-lg text-base font-medium"
            />
          </motion.div>

          <motion.div variants={fadeInUp}>
            <label className="block lg:text-lg text-sm font-light text-sec/80">
              Email ID *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="mt-1 px-4 py-3 w-full border border-sec/30 rounded-xl outline-none focus:border-sec/80 tracking-wide lg:text-lg text-base font-medium"
            />
          </motion.div>

          <motion.div variants={fadeInUp}>
            <label className="block lg:text-lg text-sm font-light text-sec/80">
              Message *
            </label>
            <textarea
              name="message"
              rows={6}
              value={formData.message}
              onChange={handleChange}
              required
              className="mt-1 p-4 w-full border border-sec/50 focus:border-sec/80 rounded-xl resize-none outline-none"
            />
          </motion.div>

          <motion.button
            type="submit"
            className="bg-dark/90 text-light px-5 py-4 rounded-xl hover:bg-dark transition w-full flex items-center justify-center gap-2 cursor-pointer disabled:bg-sec/50"
            disabled={isSending}
            variants={fadeInUp}
          >
            <TbMessage className="text-xl" />
            {isSending ? "Sending..." : "Send Message"}
          </motion.button>

          {error && (
            <motion.p className="text-red-500 text-sm" variants={fadeInUp}>
              {error}
            </motion.p>
          )}
        </motion.form>
      </motion.div>

      {/* Success Modal */}
      {isSubmitted && (
        <motion.div
          className="fixed inset-0 z-50 bg-dark/30 backdrop-blur-sm bg-opacity-40 flex items-center justify-center p-12"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="bg-light rounded-2xl p-8  flex flex-col items-center animate-fadeIn relative overflow-hidden"
            ref={modalRef}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <div className="checkmark-container mb-4">
              <div className="checkmark draw"></div>
            </div>
            <h2 className="text-xl font-semibold text-primary mb-2">
              Message Sent!
            </h2>
            <p className="text-sec text-sm text-center font-light">
              Thanks for reaching out. I’ll get back to you soon.
            </p>
            <ShrinkingBar duration={3} />
          </motion.div>
        </motion.div>
      )}
    </div>
  );
};

export default Contact;
