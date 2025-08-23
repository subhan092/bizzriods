"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const TeamSection = () => {
  return (
    <section className="bg-[#E7040B] text-white py-20">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center gap-12">
        
        {/* Founder Image */}
        <motion.div
          initial={{ opacity: 0, x: -100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="flex-shrink-0"
        >
          <Image
            src="/founder.jpg" // replace with your image path
            alt="Founder"
            width={300}
            height={300}
            className="rounded-full shadow-2xl border-4 border-white"
          />
        </motion.div>

        {/* Founder Info */}
        <motion.div
          initial={{ opacity: 0, x: 100 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          viewport={{ once: true }}
          className="text-center md:text-left"
        >
          <h2 className="text-4xl font-bold mb-4 drop-shadow-lg">
            Meet Our Founder
          </h2>
          <p className="text-lg text-white/90 leading-relaxed mb-6">
            Our founder, <span className="font-semibold">John Doe</span>, 
            started this journey with a vision to revolutionize the industry. 
            With years of dedication and passion, he has built a team that 
            delivers excellence and innovation at every step.
          </p>
          <motion.button
            whileHover={{ scale: 1.1, boxShadow: "0px 0px 20px #fff" }}
            whileTap={{ scale: 0.95 }}
            className="px-6 py-3 bg-white text-[#E7040B] font-semibold rounded-full shadow-lg"
          >
            Learn More
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default TeamSection;
