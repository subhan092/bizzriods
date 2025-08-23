"use client";

import { motion } from "framer-motion";
import { Cpu, CpuIcon } from "lucide-react";

export default function AIInjectionSection({ caseStudy }) {
  return ( 
    <section className="w-full py-16 px-6 md:px-20 bg-[#E7000B] flex flex-col md:flex-row items-center gap-10">
      
      {/* Left: AI Illustration / Icon */}
      <motion.div
        className="w-full md:w-1/2 flex justify-center"
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
      >
        <div className="w-48 h-48 md:w-64 md:h-64 bg-white rounded-full flex items-center justify-center shadow-lg">
          <CpuIcon className="w-20 h-20 text-[#FFD700]" />
        </div>
      </motion.div>

      {/* Right: AI Solution Text */}
      <motion.div
        className="w-full md:w-1/2"
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-extrabold text-[#FFD700] mb-6">
          AI Injection
        </h2>
        <p className="text-gray-200 text-lg md:text-xl leading-relaxed">
          {caseStudy.aiInjection}
        </p>
      </motion.div>
    </section>
  );
}
