import React from "react";
import { Code, Cpu, Smartphone, Globe, Database, Brain } from "lucide-react";

const services = [
  {
    icon: <Code size={45} className="text-yellow-400" />,
    title: "Web Development",
    description: "High-performance websites & web apps built with the latest MERN technologies.",
  },
  {
    icon: <Cpu size={45} className="text-yellow-400" />,
    title: "AI Solutions",
    description: "Custom AI tools & automation to enhance your business efficiency.",
  },
  {
    icon: <Smartphone size={45} className="text-yellow-400" />,
    title: "Mobile Apps",
    description: "Seamless cross-platform mobile apps for Android & iOS.",
  },
  {
    icon: <Globe size={45} className="text-yellow-400" />,
    title: "Cloud Integration",
    description: "Secure and scalable cloud services to support business growth.",
  },
  {
    icon: <Database size={45} className="text-yellow-400" />,
    title: "Data Management",
    description: "Smart databases & APIs for storing and managing your data efficiently.",
  },
  {
    icon: <Brain size={45} className="text-yellow-400" />,
    title: "NLP & Chatbots",
    description: "AI-powered conversational bots & language models for customer support.",
  },
];

const Services = () => {
  return (
    <section className="py-16 bg-[#E7000B]">
      <div className="max-w-7xl mx-auto px-6 text-center">
        {/* Section Title */}
        <h2 className={`text-4xl font-bold text-white  mb-12`}>
          What We <span className="text-[#FFD700] ">Offer</span> 
        </h2>

        {/* Responsive Grid */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-transform duration-300 hover:-translate-y-2"
            >
              <div className="flex  justify-center mb-4">{service.icon}</div>
              <h3 className="text-xl  text-[#E7000B] font-semibold mb-2">{service.title}</h3>
              <p className="text-black text-sm">{service.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
