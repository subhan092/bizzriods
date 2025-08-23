"use client";
import React from "react";
import { motion } from "framer-motion";  // <-- ye line zaroor honi chahiye

const ProofSection = () => {
  return (
    <section className="bg-[#E7040B] text-white  py-20">
      <div className="relative max-w-5xl  mx-auto  text-center">
        {/* Heading with glow */}
        <motion.h2
          className="text-4xl md:text-5xl font-bold mb-12 drop-shadow-[0_0_15px_rgba(255,255,255,0.8)]"
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          Numbers Don’t Lie
        </motion.h2>

        {/* Stats Grid */}
        <div className="grid px-6 md:px-0 grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { number: "500+", label: "Projects Completed" },
            { number: "200+", label: "Happy Clients" },
            { number: "50+", label: "Awards Won" },
          ].map((item, index) => (
            <motion.div
              key={index}
              className="p-6 rounded-2xl shadow-lg bg-white/10 backdrop-blur-sm hover:scale-105 transition-transform duration-300"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.8 }}
            >
              <h3 className="text-5xl font-extrabold text-white drop-shadow-[0_0_3px_rgba(255,255,255,0.9)]">
                {item.number}
              </h3>
              <p className="mt-4 text-lg font-medium">{item.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProofSection;
