"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Code2 } from "lucide-react";
import { projects } from "@/lib/data";
import { staggerContainer, staggerItem } from "@/lib/animations";

function ProjectCard({
  title,
  description,
  tags,
  link,
  github,
}: {
  title: string;
  description: string;
  tags: string[];
  link: string;
  github: string;
}) {
  return (
    <motion.div
      variants={staggerItem}
      whileHover={{ y: -6, transition: { duration: 0.2 } }}
      className="group relative rounded-2xl bg-surface/50 border border-white/5 hover:border-primary/20 overflow-hidden transition-colors"
    >
      {/* Gradient accent on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />

      <div className="relative p-6">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-xl font-semibold text-white group-hover:text-primary-light transition-colors">
            {title}
          </h3>
          <div className="flex gap-2">
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-muted hover:text-white hover:bg-white/5 transition-colors"
              aria-label={`View ${title} on GitHub`}
            >
              <Code2 size={18} />
            </a>
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-lg text-muted hover:text-white hover:bg-white/5 transition-colors"
              aria-label={`View ${title} live demo`}
            >
              <ExternalLink size={18} />
            </a>
          </div>
        </div>

        <p className="text-sm text-muted leading-relaxed mb-4">
          {description}
        </p>

        <div className="flex flex-wrap gap-2">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-medium rounded-full bg-primary/10 text-primary-light border border-primary/10"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function ProjectsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="projects" className="py-24 sm:py-32 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={staggerContainer}
        >
          <motion.div variants={staggerItem} className="text-center mb-16">
            <span className="text-sm font-semibold tracking-widest uppercase text-primary-light">
              Portfolio
            </span>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold text-white">
              Featured Projects
            </h2>
            <div className="mt-4 mx-auto w-16 h-1 rounded-full bg-gradient-to-r from-primary to-accent" />
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid grid-cols-1 md:grid-cols-2 gap-6"
          >
            {projects.map((project) => (
              <ProjectCard key={project.title} {...project} />
            ))}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
