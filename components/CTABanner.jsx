// components/CTABanner.js
import Link from "next/link";
import AiLinesBackground from "./BackgroundAnimation";

const CTABanner = () => {
  return (
    <section className="relative w-full  bg-red-600  border-b border-white overflow-hidden">
      <div className="absolute inset-0 w-full h-full z-0">
        <AiLinesBackground />
      </div>

      {/* Content remains same */}
      <div className="relative z-20 max-w-5xl mx-auto flex flex-col items-center justify-center text-center text-white px-6 py-12">
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
          Ready To Beat Your Competition?? Let’s Talk!
        </h2>
        <p className="text-sm sm:text-base md:text-lg text-white/90 max-w-2xl mb-6">
          Don’t wait until your competitors crush you. Strike first.
        </p>
        <Link
          href="/contact"
          className="bg-yellow-400 text-black font-semibold py-3 px-8 rounded-full shadow-lg hover:scale-105 hover:bg-yellow-500 transition-all duration-300"
        >
          Talk To AI Strategists
        </Link>
      </div>
    </section>
  );
};

export default CTABanner;