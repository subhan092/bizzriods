import { ArrowRight, ArrowRightToLine } from "lucide-react";
import Image from "next/image";
// import AiLinesBackground from "./BackgroundAnimation";

// import AiLinesBackground from "./BackgroundAnimation";

export default function TransformationStory() {
  return (
    <section className="w-full  relative  bg-[#E7000B] py-14 md:py-10 px-6">
      {/* <div className="absolute inset-0 -z-10">
    <AiLinesBackground />
  </div> */}

      <div className="relative z-10 ">
        <div className="max-w-5xl mx-auto pb-12 md:pb-8 text-center flex flex-col items-center">
          {/* 🎯 Main Heading */}
          <h2 className="font-anton text-4xl md:text-6xl leading-tight text-white drop-shadow-[0_0_18px_rgba(255,215,0,0.35)]">
            From{" "}
            <span className="text-[#E7000B] bg-white px-2 rounded">
              Frustration
            </span>{" "}
            to <span className="text-[#FFD700]">Full Control</span>
          </h2>
        </div>

        <div className="max-w-6xl mx-auto grid  md:grid-cols-2 gap-8 items-center">
          {/* 1. Before Image + Pain Point */}
          <div className="order-2 md:order-first">
            <Image
              src="/before.png"
              width={500}
              height={500}
              alt="Before"
              className="rounded-2xl fill-black  drop-shadow-xl/50 "
            />
          </div>
          <div className="order-1 ">
            <h2 className="text-2xl md:text-4xl font-bold bg-[#E7000B ] text-[#FFD700]">
              <span className="bg-white text-3xl md:text-5xl rounded">🚨</span> Before: Stuck in Slow
              Systems
            </h2>
            <p className="mt-4 text-white">
              Our client’s team wasted countless hours on{" "}
              <strong>manual tasks</strong>, <strong>fragmented data</strong>,
              and <strong>constant delays</strong>. Growth felt impossible, and
              every decision took weeks instead of minutes.
            </p>
          </div>

          {/* 4. After Image + Success */}
          <div className="order-2 ">
            <h2 className="text-2xl md:text-4xl font-bold text-[#FFD700]">
            <span className="bg-white text-3xl md:text-5xl rounded">⚡</span>  After: Streamlined, Scalable Growth
            </h2>
            <p className="mt-4 text-white">
              With <strong className="text-2xl text-red-600 bg-white">Bizzroids AI</strong>, processes ran{" "}
              <strong>10x faster</strong>, collaboration flowed smoothly, and
              leaders made <strong>data-driven decisions in real-time</strong>.
              What once held them back became their competitive advantage.
            </p>
          </div>
          <div className="order-3 md:order-last">
            <Image
              src="/after.png"
              width={500}
              height={500}
              alt="After"
              className="rounded-2xl fill-black  drop-shadow-xl/50"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
