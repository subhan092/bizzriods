import Link from "next/link";
import { Anton, Lato } from "next/font/google";
import AiLinesBackground from "./BackgroundAnimation";

const lato = Lato({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-lato",
});

const anton = Anton({
  subsets: ["latin"],
  weight: ["400"],
  display: "swap",
});

export default function HeroSection() {
  return (
    <section className="relative bg-red-600 border-b  border-b-white w-full h-[90vh] text-center px-4 md:px-0 flex flex-col items-center justify-center">
      {/* Background Animation */}
      <div className="absolute inset-0">
        <AiLinesBackground />
      </div>

      {/* Text & Button */}
      <div className="relative z-10">
        {/* Main Heading */}
        <h1
          className={` font-anton    text-[3.5rem] md:text-[6rem] leading-tight`}
        >
          <span className="text-black ">THE </span>
          <span className="text-white ">STEROIDS </span>
          <span className="text-black ">YOUR </span>
          <span className="text-white ">BUSINESS </span>
          <br />
          <span className="text-black ">NEEDS IS </span>
          <span className="text-[#FFD700] ">AI</span>
        </h1>

        {/* Subheading */}
        <h2
          className={`mt-6 text-[#FFD700] text-xl md:text-2xl font-light ${lato.className} `}
        >
          ARE YOU BEING BULLIED BY YOUR COMPETITION?
          <br />
          THE ANSWER IS AI
        </h2>

        {/* Contact Button */}
        <Link
          href="/contact-us"
          aria-label="Contact Us"
          className={`mt-8 hidden md:inline-block bg-[#FFD700] text-red-600  hover:font-bold font-semibold  px-6 py-3 text-sm rounded transition-all hover:shadow-[0_0_20px_#FFD700] ${lato.className} `}
        >
          CONTACT US
        </Link>

        <Link
          href="/contact-us"
          className="  md:hidden inline-block rounded text-red-600 px-5 py-2 mt-8 text-sm font-bold bg-[#FFD700] hover:bg-[#ffd900d8] transition"
        >
          Schedule Demo
        </Link>

      </div>
    </section>
  );
}
