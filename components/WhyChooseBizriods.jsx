import React from "react";
import { CheckCircle } from "lucide-react";

const WhyChooseBizriods = () => {
  const features = [
    {
      title: "Cutting-Edge AI Solutions",
      desc: "We integrate AI-driven insights to give your business a data-backed competitive edge.",
    },
    {
      title: "Proven Growth Strategies",
      desc: "Our methods are tested, results-driven, and tailored to your unique goals.",
    },
    {
      title: "Seamless Digital Transformation",
      desc: "From process automation to online expansion, we make the shift smooth and impactful.",
    },
    {
      title: "Dedicated Expert Support",
      desc: "Our team works as an extension of yours to ensure consistent success.",
    },
  ];

  return (
    <section className="bg-gray-50 py-16 px-6 lg:px-20">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
          Why Businesses Choose{" "}
          <span className="text-[#E7000B] ">Bizzroids</span> for Their Growth
        </h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-12">
          We empower modern businesses to outpace competition with
          data-driven strategies, innovative technologies, and unmatched
          execution.
        </p>

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-[#E7000B] shadow-md rounded-xl p-6 text-left hover:shadow-xl transition duration-300"
            >
              <CheckCircle className="text-yellow-500 w-8 h-8 mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-white text-sm">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseBizriods;
