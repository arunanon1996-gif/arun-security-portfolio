"use client";

import { motion } from "framer-motion";

interface Props {
  title: string;
  category: string;
  metric: string;
  summary: string;
  technologies: string[];
}

export default function ProjectCard({
  title,
  category,
  metric,
  summary,
  technologies,
}: Props) {
  return (
    <motion.div
      whileHover={{
  y: -12,
  scale: 1.02,
  rotateX: 2,
  rotateY: -2,
}}
      className="
      bg-white
      rounded-3xl
      overflow-hidden
      shadow-xl hover:shadow-2xl
      border
      border-slate-100
      "
    >
      <div
  className="
  h-56
  relative
  overflow-hidden

  bg-gradient-to-br
  from-blue-600
  via-cyan-500
  to-violet-600
  "
>
  <div
    className="
    absolute
    inset-0
    bg-black/10
    "
  />

  <div
    className="
    absolute
    bottom-6
    left-6
    text-white
    text-2xl
    font-bold
    "
  >
    {title}
  </div>
</div>

      <div className="p-8">

        <div
          className="
          flex
          justify-between
          items-center
          "
        >
          <span
            className="
            text-sm
            text-blue-600
            font-medium
            "
          >
            {category}
          </span>

          <span
            className="
            text-sm
            font-semibold
            "
          >
            {metric}
          </span>
        </div>

        <h3
          className="
          mt-4
          text-2xl
          font-bold
          text-slate-900
          "
        >
          {title}
        </h3>

        <p
          className="
          mt-4
          text-slate-600
          "
        >
          {summary}
        </p>

        <div
          className="
          flex
          flex-wrap
          gap-2
          mt-6
          "
        >
          {technologies.map((tech) => (
            <span
              key={tech}
              className="
              px-3
              py-1
              rounded-full
              bg-slate-100
              text-sm
              "
            >
              {tech}
            </span>
          ))}
        </div>

      </div>
    </motion.div>
  );
}