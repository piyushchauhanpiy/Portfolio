"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { fadeInUp } from "@/lib/animations";

export default function CTASection({
  onContactClick,
}: {
  onContactClick: () => void;
}) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      ref={ref}
      id="cta"
      className="py-24 sm:py-32 relative overflow-hidden"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        aria-hidden="true"
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[160px]" />
      </div>

      <motion.div
        initial="hidden"
        animate={isInView ? "visible" : "hidden"}
        variants={fadeInUp}
        className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative"
      >
        <span className="text-sm font-semibold tracking-widest uppercase text-primary-light">
          Let&apos;s Connect
        </span>
        <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">
          Have a Project in Mind?
        </h2>
        <p className="mt-4 text-lg text-muted leading-relaxed">
          I&apos;m always open to discussing new projects, creative ideas, or
          opportunities to be part of your vision. Let&apos;s create something
          amazing together.
        </p>
        <motion.button
          onClick={onContactClick}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="mt-8 px-10 py-4 rounded-full bg-gradient-to-r from-primary to-accent text-white font-semibold text-lg shadow-xl shadow-primary/30 hover:shadow-primary/50 transition-shadow"
        >
          Get in Touch
        </motion.button>
      </motion.div>
    </section>
  );
}
