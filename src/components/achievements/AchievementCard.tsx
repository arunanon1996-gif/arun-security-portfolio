"use client";

import { motion } from "framer-motion";

interface Props {
  icon: string;
  title: string;
  subtitle: string;
}

export default function AchievementCard({
  icon,
  title,
  subtitle,
}: Props) {
  return (
    <motion.div
      whileHover={{
        y: -8,
        scale: 1.03,
      }}
      className="
      bg-white
      rounded-3xl
      p-10
      shadow-lg
      border
      border-slate-100
      text-center
      "
    >
      <div className="text-6xl">
        {icon}
      </div>

      <h3
        className="
        mt-6
        text-2xl
        font-bold
        text-slate-900
        "
      >
        {title}
      </h3>

      <p
        className="
        mt-3
        text-slate-500
        "
      >
        {subtitle}
      </p>
    </motion.div>
  );
}