"use client";

import { motion, useScroll } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();

  return (
    <motion.div
      className="
      fixed
      top-0
      left-0
      right-0
      h-1
      z-[9999]
      origin-left
      bg-gradient-to-r
      from-blue-600
      via-cyan-500
      to-violet-500
      "
      style={{
        scaleX: scrollYProgress,
      }}
    />
  );
}