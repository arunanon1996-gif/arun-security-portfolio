"use client";

import { motion } from "framer-motion";

export default function FloatingGlow() {
  return (
    <>
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
        }}
        transition={{
          duration: 35,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
        fixed
        top-20
        left-10

        h-[350px]
        w-[350px]

        rounded-full

        bg-blue-300/15

        blur-[100px]

        pointer-events-none
        -z-10
        "
      />

      <motion.div
        animate={{
          x: [0, -100, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
        fixed
        bottom-20
        right-10

        h-[500px]
        w-[500px]

        rounded-full

        bg-indigo-300/15

        blur-[140px]

        pointer-events-none
        -z-10
        "
      />
    </>
  );
}