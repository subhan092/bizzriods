"use client";

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';





export default function CaseStudiesSection({ caseStudies }) {
  // use client side fetch .... for se change without re build and redeploy..
  // const [caseStudies, setCaseStudies] = useState([]);

  // useEffect(() => {
  //   fetch('/data/Casestudies.json')
  //     .then(res => res.json())
  //     .then(data => setCaseStudies(data));
  // }, []);
  return (
    <section id="case-studies" className="py-20 px-6 md:px-12 bg-white text-white">
      {/* <div className="text-center mb-12">
        <h2 className="text-4xl font-extrabold">
          Case Studies: Businesses on <span className="text-[#FFD700]">AI Steroids</span>
        </h2>
        <p className="mt-4 text-lg max-w-2xl mx-auto">
          Every business has problems. We inject AI, and the results speak louder than words.
        </p>
      </div> */}

      <div className="flex flex-col gap-12">
        {caseStudies.map((caseItem, index) => (
          <motion.div
            key={caseItem.id}
            className="flex flex-col lg:flex-row bg-[#E7000B]  rounded-xl overflow-hidden shadow-lg"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2, duration: 0.8, ease: 'easeOut' }}
            viewport={{ once: true }}
          >
            {/* Image */}
            <div className="lg:w-1/2  relative h-64 lg:h-auto">
              <Image
                src={caseItem.image}
                alt={caseItem.title}
                fill
                className="object-cover transition-transform duration-500 hover:scale-105"
              />
            </div>

            {/* Content */}
            <div className="lg:w-1/2 p-4 md:p-8 flex flex-col justify-center ">
              <h3 className="text-2xl font-bold mb-4 text-yellow-400">{caseItem.title}</h3>
              <p className="mb-2">
                <span className="font-semibold text-yellow-400">Problem: </span>{caseItem.problem}
              </p>
              <p className="mb-4">
                <span className="font-semibold text-yellow-400">AI Injection: </span>{caseItem.aiInjection}
              </p>
              <Link href={caseItem.link} className="inline-flex items-center hover:text-yellow-400 text-yellow-400 font-semibold hover:underline">
                See Full Results →
              </Link>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
