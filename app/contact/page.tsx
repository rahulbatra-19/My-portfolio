"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import SectionTitle from "@/components/UI/SectionTitle";
import { fadeInUp } from "@/components/Animation/CardAnimations";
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

      setTimeout(() => setIsSubmitted(false), 3000);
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
    <div>
      <SectionTitle bgText="Connect" mainText="Contact" index="05" />
      <div className="grid gap-16 lg:grid-cols-12">
        <motion.div
          className="lg:col-span-5"
          initial="hidden"
          animate="show"
          variants={fadeInUp}
        >
          <h2 className="font-display text-4xl leading-[0.95] md:text-6xl">
            Let&apos;s build something considered.
          </h2>
          <p className="mt-6 text-lg leading-8 text-sec">
            I&apos;m always interested in discussing new opportunities across AI
            engineering, LLM applications, RAG systems, SaaS products,
            integrations, and mobile applications.
          </p>
          <p className="mt-4 text-sec">
            Whether you have a role, project, or just want to connect, feel free
            to reach out.
          </p>

          <div className="mt-10 space-y-3 text-sm">
            <p>
              <span className="text-sec">Email</span>
              <br />
              <a href="mailto:rahul@sheetsyncers.com" className="text-lg">
                rahul@sheetsyncers.com
              </a>
            </p>
            <p>
              <span className="text-sec">Location</span>
              <br />
              Delhi NCR, India
            </p>
            <p>
              <span className="text-sec">Practice</span>
              <br />
              AI + Full Stack Engineer
            </p>
          </div>

          <div className="mt-10 border-t border-[var(--line)] pt-6">
            <p className="text-[11px] uppercase tracking-[0.2em] text-sec">
              Open to
            </p>
            <ul className="mt-4 space-y-2 text-sm text-sec">
              <li>AI + Full Stack Engineering Roles</li>
              <li>LLM, RAG & Generative AI Products</li>
              <li>SaaS & Product Development</li>
              <li>Mobile App Development</li>
              <li>Contract & Freelance Opportunities</li>
            </ul>
          </div>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit}
          className="space-y-8 lg:col-span-7"
          initial="hidden"
          animate="show"
          variants={fadeInUp}
        >
          <div>
            <label className="block text-[11px] uppercase tracking-[0.2em] text-sec">
              Full Name *
            </label>
            <input
              type="text"
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              className="mt-3 w-full border-0 border-b border-[var(--line)] bg-transparent py-3 text-lg outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-[0.2em] text-sec">
              Email ID *
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="mt-3 w-full border-0 border-b border-[var(--line)] bg-transparent py-3 text-lg outline-none focus:border-primary"
            />
          </div>

          <div>
            <label className="block text-[11px] uppercase tracking-[0.2em] text-sec">
              Message *
            </label>
            <textarea
              name="message"
              rows={6}
              value={formData.message}
              onChange={handleChange}
              required
              className="mt-3 w-full resize-none border-0 border-b border-[var(--line)] bg-transparent py-3 text-lg outline-none focus:border-primary"
            />
          </div>

          <button
            type="submit"
            className="inline-flex items-center rounded-full bg-dark px-7 py-3 text-sm uppercase tracking-[0.16em] text-page cursor-pointer disabled:opacity-50"
            disabled={isSending}
          >
            {isSending ? "Sending..." : "Send Message"}
          </button>

          {error && <p className="text-sm text-red-500">{error}</p>}
          <p className="text-sm text-sec">
            I typically respond within 24–48 hours. If it&apos;s urgent, mention
            that in the message.
          </p>
        </motion.form>
      </div>

      {isSubmitted && (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-dark/30 p-12 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >
          <motion.div
            className="relative flex flex-col items-center overflow-hidden bg-light p-8 animate-fadeIn"
            ref={modalRef}
            initial={{ scale: 0.96, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <div className="checkmark-container mb-4">
              <div className="checkmark draw"></div>
            </div>
            <h2 className="font-display mb-2 text-3xl">Message Sent</h2>
            <p className="text-center text-sm text-sec">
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
