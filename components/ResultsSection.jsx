"use client";

import { motion } from "framer-motion";
import { ArrowRightSquare, ArrowUp, MoveRight } from "lucide-react";
import Link from "next/link";
import CountUp from "react-countup";

export default function ResultsSection({ caseStudy }) {
  return (
    <section className="w-full  py-16 px-6 md:px-20 bg-white">
      
      {/* Title */}
      <motion.h2
        className="text-3xl md:text-5xl font-extrabold text-[#E7000B] mb-12 text-center"
        initial={{ opacity: 0, y: -20 }}
        whileInView={{ opacity: 1, y: 0 }} 
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
      >
        The Results
      </motion.h2>

      {/* Before / After Cards */}
      <div className="flex flex-col md:flex-row gap-10">
        {/* Before Card */}
        <motion.div
          className="flex-1 p-6 bg-[#d12f37] rounded-xl shadow-lg"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-bold text-gray-400 mb-4">Before</h3>
          <p className="text-gray-300 mb-4">{caseStudy && caseStudy.results.before}</p>
          {caseStudy && caseStudy.results.metrics && (
            <div className="flex flex-col gap-2">
              {Object.entries(caseStudy && caseStudy.results.metrics).map(([key, value], i) => (
                <div key={i} className="flex justify-between text-gray-400">
                  <span className="capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                  <span>{value}</span>
                </div>
              ))}
            </div>
          )}
        </motion.div>

        {/* After Card */}
        <motion.div
          className="flex-1 p-6 bg-[#E7000B] rounded-xl shadow-xl border-2 border-[#FFD700] hover:shadow-2xl transition-all"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <h3 className="text-xl font-bold text-[#FFD700] mb-4">After</h3>
          <p className="text-white mb-4">{caseStudy &&  caseStudy.results.after}</p>
          {caseStudy && caseStudy.results.metrics && (
            <div className="flex flex-col gap-2">
              {Object.entries(caseStudy && caseStudy.results.metrics).map(([key, value], i) => (
                <div key={i} className="flex justify-between text-white font-semibold">
                  <span className="capitalize">{key.replace(/([A-Z])/g, ' $1')}</span>
                  <span>
                    <CountUp end={parseFloat(value.replace('%','').replace('x',''))} duration={2} suffix={value.includes('%') ? '%' : value.includes('x') ? 'x' : ''} />
                  </span>
                </div>
              ))}
            </div>
          )}
        </motion.div>

      </div>

   <div className="w-full flex pt-4 justify-center   mx-auto">
   <Link
          href="/live-preview"
          aria-label="Contact Us"
        >
          
         <button className={` mt-8 flex  gap-2 items-center hover:cursor-pointer  bg-[#E7000B] text-white  hover:bg-[#e7000cd7] font-semibold  px-6 py-3 text-sm rounded transition-all  hover:shadow-[0_0_20px_#FFD700] font-lato `}
         > <ArrowRightSquare size={30}/>  Live Preview
</button>
        </Link>
   </div>
    </section>
  );
}
