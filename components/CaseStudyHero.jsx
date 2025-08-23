"use client";
import { motion } from "framer-motion";

export default function CaseStudyHero({ caseStudy }) {
  return (
    <section className="relative w-full h-[50vh] flex items-center justify-center text-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={caseStudy.image}
          alt={caseStudy.title}
          className="w-full h-full object-cover "
        />
        {/* Dark Overlay with Primary Color */}
        <div className="absolute inset-0 bg-[#363333] mix-blend-multiply" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-4xl px-6">
        {/* Title */}
        <motion.h1
          className="text-4xl md:text-6xl font-extrabold text-yellow-400 leading-tight drop-shadow-lg"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          {caseStudy.title}
        </motion.h1>

        {/* Impact Statement */}
        {/* <motion.p
          className="mt- text-lg md:text-2xl font-semibold text-[#F3B001] drop-shadow-md"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.2 }}
        >
          {caseStudy.impact}
        </motion.p> */}

        {/* Scroll Indicator */}
        <motion.div
          className="absolute top-30 left-1/2 -translate-x-1/2 flex flex-col items-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.6, repeat: Infinity, repeatType: "mirror" }}
        >
          <span className="text-white text-sm">Scroll</span>
          <div className="w-[2px] h-8 bg-white mt-1 rounded-full" />
        </motion.div>
      </div>
    </section>
  );
}
