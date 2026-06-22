"use client";

import { motion } from "framer-motion";
import Reveal from "@/components/ui/Reveal";

export default function ContactCTA() {
  return (
    <section id="contact"
      className="
      py-20
  bg-gradient-to-b
  from-sky-50
  via-blue-50
  to-white
  "
    >
	<Reveal>
      <div className="max-w-5xl mx-auto px-6 text-center">

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="
          text-blue-600
          font-semibold
          tracking-wide
          "
        >
          LET'S CONNECT
        </motion.p>

        <motion.h2
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{ once: true }}
          className="
          mt-6
          text-5xl
          lg:text-6xl
          font-bold
          text-slate-900
          "
        >
          Let's Build Secure Products
        </motion.h2>

        <p
          className="
          mt-8
          text-xl
          text-slate-600
          max-w-3xl
          mx-auto
          "
        >
          Product Security Engineer focused on
          Application Security, Threat Modeling,
          Secure SDLC, AI Security, and Security Automation.
        </p>

        <div
          className="
          mt-16
          flex
          flex-wrap
          justify-center
          gap-6
          "
        >
          <a
            href="mailto:YOUR_EMAIL@gmail.com"
            className="
            flex
            items-center
            gap-3
            px-6
            py-4
            rounded-2xl
            bg-white
            shadow-lg
            border
            border-slate-100
            hover:shadow-xl
            transition
            "
          >
            <span>📧</span>
            Email
          </a>

          <a
            href="https://linkedin.com/in/YOUR-LINKEDIN"
            target="_blank"
            className="
            flex
            items-center
            gap-3
            px-6
            py-4
            rounded-2xl
            bg-white
            shadow-lg
            border
            border-slate-100
            hover:shadow-xl
            transition
            "
          >
            <span>💼</span>
            LinkedIn
          </a>

          <a
            href="https://github.com/arunanon1996-gif"
            target="_blank"
            className="
            flex
            items-center
            gap-3
            px-6
            py-4
            rounded-2xl
            bg-white
            shadow-lg
            border
            border-slate-100
            hover:shadow-xl
            transition
            "
          >
            <span>🐙</span>
            GitHub
          </a>

          <a
            href="/resume/arun-kumar-resume.pdf"
            target="_blank"
            className="
            flex
            items-center
            gap-3
            px-6
            py-4
            rounded-2xl
            bg-blue-600
            text-white
            hover:bg-blue-700
            transition
            "
          >
            <span>📄</span>
            Resume
          </a>
        </div>

      </div>
	  </Reveal>
    </section>
  );
}