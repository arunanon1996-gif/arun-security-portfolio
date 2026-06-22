"use client";

import { motion } from "framer-motion";

export default function SectionDivider() {
  return (
    <div className="relative h-24 overflow-hidden">

      <motion.div
        animate={{
          x: ["-10%", "10%", "-10%"],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "linear",
        }}
        className="
        absolute
        left-0
        right-0
        top-1/2
        h-px

        bg-gradient-to-r

        from-transparent
        via-blue-300
        to-transparent
        "
      />

      <motion.div
        animate={{
          x: ["10%", "-10%", "10%"],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}
        className="
        absolute
        left-1/4
        top-1/2

        h-20
        w-20

        rounded-full

        bg-blue-300/20

        blur-3xl
        "
      />

    </div>
  );
}