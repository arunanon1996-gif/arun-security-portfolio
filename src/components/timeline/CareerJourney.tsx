"use client";

import { motion } from "framer-motion";
import { timeline } from "@/data/timeline";
import Reveal from "@/components/ui/Reveal";

export default function CareerJourney() {
  return (
    <section
  id="journey"
  className="
  scroll-mt-32
  py-16
  bg-white
  "
>
	 <Reveal>

      <div className="max-w-6xl mx-auto px-6">

        <div className="text-center">

          <p className="text-blue-600 font-medium">
            CAREER EVOLUTION
          </p>
		  
          <h2
            className="
            mt-4
            text-5xl
            font-bold
            text-slate-900
            "
          >
            Security Journey
          </h2>

          <p
            className="
            mt-6
            text-xl
            text-slate-500
            "
          >
            From Security Operations to Product Security Engineering
          </p>

        </div>

        <div
          className="
          mt-20
          relative
          "
        >

          <motion.div
  initial={{
    height: 0,
  }}
  whileInView={{
    height: "100%",
  }}
  viewport={{
    once: true,
  }}
  transition={{
    duration: 1.5,
  }}
  className="
  absolute
  left-1/2
  top-0
  w-[4px]
  bg-gradient-to-b
  from-blue-600
  to-cyan-500
  -translate-x-1/2
  "
/>

          <div className="space-y-8">

            {timeline.map((item, index) => (
              <motion.div
                key={item.year}
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                className={`
                  flex
                  items-center
                  ${
                    index % 2 === 0
                      ? "justify-start"
                      : "justify-end"
                  }
                `}
              >
                <div
                  className="
                  bg-white
                  rounded-3xl
                  p-5
                  shadow-xl
                  border
                  border-slate-100
                  max-w-lg
                  "
                >
                  <div
                    className="
                    text-blue-600
                    font-bold
                    "
                  >
                    {item.year}
                  </div>

                  <h3
                    className="
                    mt-2
                    text-2xl
                    font-bold
                    text-slate-900
                    "
                  >
                    {item.title}
                  </h3>

                  <p
                    className="
                    text-blue-600
                    mt-2
                    "
                  >
                    {item.company}
                  </p>

                  <p
                    className="
                    mt-4
                    text-slate-600
                    "
                  >
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

        </div>

      </div>
	   </Reveal>
    </section>
  );
};