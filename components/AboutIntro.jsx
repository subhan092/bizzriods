// components/AboutIntro.js
"use client";
import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

export default function AboutIntro() {
  return (
    <section className="relative overflow-hidden">
      {/* Background: deep red gradient + subtle vignette */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#E7000B] via-[#E7000B] to-[#E7000B]" />
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_20%_20%,rgba(255,215,0,0.12),transparent_35%),radial-gradient(circle_at_80%_30%,rgba(255,215,0,0.08),transparent_35%)]" />

    
      <div className="relative mx-auto max-w-8xl px-6 md:px-12 py-15 ">
        <div className="grid items-center gap-10 md:gap-14 lg:grid-cols-2">
          {/* Left: Headline + subcopy */}
          <div>
            <h1 className="font-anton text-4xl leading-[1.09] text-white  lg:text-6xl">
              WE&apos;RE NOT JUST ANOTHER TECH COMPANY —{" "}
              <span className="text-[#FFD700] drop-shadow-[0_0_18px_rgba(255,215,0,0.35)]">
                WE&apos;RE THE AI STEROIDS
              </span>{" "}
              THAT FUEL YOUR GROWTH
            </h1>

            <p className="mt-6 max-w-2xl text-base text-neutral-200 md:text-lg">
              Our mission is simple: give businesses an unfair advantage with
              production-ready AI — faster decisions, automated operations,
              and growth that leaves competitors behind.
            </p>

            <div className="mt-8 flex items-center gap-6 text-sm tracking-wide text-neutral-300">
              <span className="inline-flex items-center gap-2">
                <i className="h-2 w-2 rounded-full bg-[#FFD700] shadow-[0_0_12px_2px_rgba(255,215,0,0.6)]" />
                Speed
              </span>
              <span className="inline-flex items-center gap-2">
                <i className="h-2 w-2 rounded-full bg-[#FFD700] shadow-[0_0_12px_2px_rgba(255,215,0,0.6)]" />
                Intelligence
              </span>
              <span className="inline-flex items-center gap-2">
                <i className="h-2 w-2 rounded-full bg-[#FFD700] shadow-[0_0_12px_2px_rgba(255,215,0,0.6)]" />
                Precision
              </span>
            </div>
          </div>

          {/* Right: Animated Strength Hand */}
          <div className="relative mx-auto w-full max-w-[420px] flex  justify-center">
            <StrengthHand />
          </div>
        </div>

        {/* border-white/10 bg-white/5  */}
        {/* Mission block (bottom band) */} 
        <div className="mt-16 rounded-2xl  bg-[#FFD700] p-6 backdrop-blur md:p-8">
        {/* text-[#FFD700] */}
          <p className="text-sm font-semibold tracking-widest  text-[#E7000B]">
            OUR MISSION
          </p>
          
          <h2 className="mt-3 font-anton text-2xl text-[#E7000B]  md:text-4xl">
            We help businesses crush competition by turning AI into their secret
            weapon.
          </h2>
        </div>
      </div>
    </section>
  );
}

/* --- Animated Strength Hand Component --- */
function StrengthHand() {
  return (
    <motion.div
      className="relative w-64 h-64 md:w-80 md:h-80 flex items-center justify-center"
      animate={{
        scale: [1, 1.08, 1],
        boxShadow: [
          "0 0 15px rgba(255,215,0,0.3)",
          "0 0 35px rgba(255,215,0,0.8)",
          "0 0 15px rgba(255,215,0,0.3)"
        ]
      }}
      transition={{
        duration: 2.5,
        repeat: Infinity,
        ease: "easeInOut"
      }}
    >
      <Image
        src="/strength-hand.png" 
        alt="Our Strength"
        fill
        className="object-contain"
      />
    </motion.div>
  );
}
