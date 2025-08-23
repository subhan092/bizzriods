"use client";

import { motion } from "framer-motion";
import AiLinesBackground from "./BackgroundAnimation";

export default function ContactHero() {
  return (
    <section className="relative w-full min-h-[50vh] flex items-center justify-center bg-gradient-to-b bg-[#E7000B] overflow-hidden">
      {/* Overlay */}
      <div className="absolute inset-0" />

      <div className="absolute inset-0 w-full h-full z-0">
        <AiLinesBackground />
      </div>

      {/* Content */}
      <div className="relative z-20 text-center max-w-4xl px-6">
        <motion.h1
          className="text-4xl md:text-6xl font-extrabold text-white mb-6 leading-tight"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          Let’s Build Your{" "}
          <br />
          <span className="text-[#FFD700]">AI-Powered Success Story</span>
        </motion.h1>

        <motion.p
          className="text-lg md:text-2xl text-gray-200 font-light"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          Tell us about your challenge — we’ll craft the solution.
        </motion.p>
      </div>
    </section>
  );
}
