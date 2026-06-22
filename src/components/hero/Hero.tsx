"use client";

import { motion } from "framer-motion";
import ValueCard from "./ValueCard";

export default function Hero() {
  return (

    <section id="home"
      className="
      pt-32
	  min-h-screen
      flex
      items-center
      bg-gradient-to-b
      from-white
      via-slate-50
      to-blue-50
      "
    >
      <div className="max-w-7xl mx-auto px-6 w-full">
        <div
          className="
          grid
          lg:grid-cols-2
          gap-20
          items-center
          "
        >
          {/* LEFT SIDE */}

          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <span
                className="
                px-4
                py-2
                rounded-full
                bg-green-100
                text-green-700
                text-sm
                font-medium
                "
              >
                Available for Product Security Opportunities
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mt-8 md:text-7xl lg:text-8xl font-bold text-slate-900"
            >
              Arun Kumar
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mt-4 text-4xl font-semibold text-blue-600"
            >
              Product Security Engineer
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="mt-8 text-xl text-slate-600 max-w-xl"
            >
              Building secure products through Application Security,
              Threat Modeling, Secure SDLC, AI Security, and Security
              Automation.
            </motion.p>

            {/* COMPANY BADGES */}

            <div className="flex gap-4 mt-8 flex-wrap">
              <div className="px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm">
                Sutherland
              </div>

              <div className="px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm">
                Comcast
              </div>

              <div className="px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm">
                Product Security
              </div>

              <div className="px-4 py-2 rounded-full bg-white border border-slate-200 shadow-sm">
                5+ Years Experience
              </div>
            </div>

            {/* CTA BUTTONS */}

            <div className="flex gap-4 mt-10 flex-wrap">
              <a
                href="/public/resume/arun-kumar-resume.pdf"
                className="
                px-6
                py-3
                rounded-xl
                bg-blue-600
                text-white
                hover:bg-blue-700
                transition
                "
              >
               Resume
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="
                px-6
                py-3
                rounded-xl
                border
                border-slate-300
                hover:bg-slate-100
                transition
                "
              >
                LinkedIn
              </a>

              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="
                px-6
                py-3
                rounded-xl
                border
                border-slate-300
                hover:bg-slate-100
                transition
                "
              >
                GitHub
              </a>
            </div>
          </div>

          {/* RIGHT SIDE */}

          <div className="relative">
            <div
              className="
              absolute
              inset-0
              bg-blue-300/20
              blur-3xl
              rounded-full
              "
            />

            <div
              className="
              relative
              grid
              grid-cols-2
              gap-6
              "
            >
              <ValueCard
                value="5+"
                label="Years Experience"
              />

              <ValueCard
                value="50+"
                label="Security Assessments"
              />

              <ValueCard
                value="Prod"
                label="Product Security"
              />

              <ValueCard
                value="AI"
                label="Security Research"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}