"use client";

import { motion } from "framer-motion";
import { AlertTriangle } from "lucide-react";

export default function ProblemSection({ caseStudy }) {
  return (
    <section className="relative w-full py-16 px-6 md:px-20 bg-[#E7000B]">
      {/* Title */}
      <motion.h2
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="text-3xl md:text-5xl font-extrabold text-white mb-10 flex items-center gap-3"
      >
        <AlertTriangle className="w-8 h-8 text-black" />
        <span className="text-[#FFD700]">The Problem</span>
      </motion.h2>

      {/* Problem Text */}
      <motion.p
        // initial={{ opacity: 0, y: 20 }}
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.7, delay: 0 }}
        viewport={{ once: true }}
        className="text-lg md:text-xl text-white max-w-3xl leading-relaxed"
      >
        {caseStudy && caseStudy.problem}
      </motion.p>

      {/* Optional Client Quote */}
      {caseStudy.clientQuote && (
        <motion.blockquote
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0 }}
          viewport={{ once: true }}
          className="mt-10 border-l-4 border-[#FFD700] pl-6 italic text-white max-w-2xl"
        >
          “{caseStudy && caseStudy.clientQuote}”
        </motion.blockquote>
      )}
    </section>
  );
}
