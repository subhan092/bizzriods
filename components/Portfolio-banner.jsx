"use client";

import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import AiLinesBackground from "./BackgroundAnimation";

export default function PortfolioBanner() {
  return (
    <section className="relative flex items-center justify-center min-h-[60vh] py-8 px-6 text-center bg-[#E7000B] overflow-hidden">
      {/* Overlay */}
      {/* <div className="absolute inset-0 bg-gradient-to-b from-[#E7000B] to-black opacity-70" /> */}
      <div className="absolute inset-0 w-full h-full z-0">
        <AiLinesBackground />
      </div>
      <motion.div
        className="relative z-10 max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.h1
          className="text-4xl font-extrabold leading-tight text-white sm:text-5xl md:text-6xl"
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.7 }}
        >
          Real <span className="text-[#FFD700]">Results</span>. Raw{" "}
          <span className="text-[#FFD700]">Power</span>. <br /> AI at Work.
        </motion.h1>

        <motion.p
          className="mt-6 text-lg text-white sm:text-xl md:text-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.7 }}
        >
          Don’t just take our word for it — see how we’ve injected{" "}
          <span className="text-[#FFD700] font-semibold">AI steroids</span> into
          businesses and made them unstoppable.
        </motion.p>

        {/* Scroll Indicator */}
        <motion.div
          className="mt-12 flex justify-center"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 10 }}
          transition={{
            delay: 1,
            duration: 1.2,
            repeat: Infinity,
            repeatType: "reverse",
          }}
        >
          <ArrowDown className="w-8 h-8 text-[#FFD700]" />
        </motion.div>
      </motion.div>
    </section>
  );
}
