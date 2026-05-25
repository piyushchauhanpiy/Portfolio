"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Palette, Rocket, Users } from "lucide-react";
import { staggerContainer, staggerItem } from "@/lib/animations";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable, well-structured code that scales.",
  },
  {
    icon: Palette,
    title: "Design Sense",
    description: "Creating visually appealing and intuitive user interfaces.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description: "Building fast, optimized applications for the best UX.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description: "Working effectively with cross-functional teams.",
  },
];

export default function AboutSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="about" className="py-24 sm:py-32 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerContainer}
        >
          <motion.div variants={staggerItem} className="text-center mb-16">
            <span className="text-sm font-semibold tracking-widest uppercase text-primary-light">
              About Me
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">
              Turning Ideas Into Reality
            </h2>
            <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-primary to-accent" />
          </motion.div>

          <motion.div
            variants={staggerItem}
            className="max-w-3xl mx-auto text-center mb-16"
          >
            <p className="text-lg text-muted leading-relaxed">
              I&apos;m a passionate full-stack developer with a keen eye for
              design and a commitment to delivering exceptional digital
              experiences. With expertise spanning front-end frameworks to
              back-end architectures, I build solutions that are both beautiful
              and robust.
            </p>
            <p className="mt-4 text-lg text-muted leading-relaxed">
              My journey in web development started with a curiosity for how
              things work on the internet, and has evolved into a career focused
              on creating impactful applications that solve real-world problems.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {highlights.map((item) => (
              <motion.div
                key={item.title}
                variants={staggerItem}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className="group p-6 rounded-2xl bg-surface/50 border border-white/5 hover:border-primary/20 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                  <item.icon className="w-6 h-6 text-primary-light" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-muted leading-relaxed">
                  {item.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
