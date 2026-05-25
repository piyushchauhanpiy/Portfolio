"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import type { Variants, HTMLMotionProps } from "framer-motion";

interface ScrollSectionProps extends HTMLMotionProps<"section"> {
  children: React.ReactNode;
  variants?: Variants;
  className?: string;
  id?: string;
}

const defaultVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function ScrollSection({
  children,
  variants = defaultVariants,
  className = "",
  id,
  ...props
}: ScrollSectionProps) {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.section
      ref={ref}
      id={id}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={variants}
      className={className}
      {...props}
    >
      {children}
    </motion.section>
  );
}
