"use client";

import { ShieldCheck, Bug, Brain, Users } from "lucide-react";
import { motion } from "framer-motion";

const strengths = [
  {
    icon: ShieldCheck,
    title: "Product Security",
    desc: "Threat Modeling, Secure SDLC, Security Reviews",
  },
  {
    icon: Bug,
    title: "Application Security",
    desc: "Web, API, Cloud & AI Security Assessments",
  },
  {
    icon: Brain,
    title: "Security Automation",
    desc: "Python Tooling, AI Research & Automation",
  },
  {
    icon: Users,
    title: "Security Leadership",
    desc: "Developer Enablement & Security Culture",
  },
];

export default function ExecutiveSummary() {
  return (
    <section
  className="
  py-24
  bg-gradient-to-b
  from-blue-50
  to-white
  "
>
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">
          <p className="text-blue-600 font-semibold">
            WHY ORGANIZATIONS HIRE ME
          </p>

          <h2 className="mt-4 text-5xl font-bold">
            Security Expertise That
            Drives Business Outcomes
          </h2>
        </div>

        <div className="grid md:grid-cols-4 gap-8 mt-16">

          {strengths.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={item.title}
                whileHover={{
                  y: -8,
                }}
                className="
                bg-white
                p-8
                rounded-3xl
                shadow-lg
                border
                border-slate-100
                "
              >
                <Icon
                  size={40}
                  className="text-blue-600"
                />

                <h3 className="mt-6 text-xl font-bold">
                  {item.title}
                </h3>

                <p className="mt-4 text-slate-600">
                  {item.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}