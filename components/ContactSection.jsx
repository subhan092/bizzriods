"use client";

import { Mail, Phone, Linkedin } from "lucide-react";
import { motion } from "framer-motion";

export default function ContactSection() {
  return (
    <section className="w-full bg-[#E7000B] text-white py-16 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="md:col-span-2 bg-white backdrop-blur-lg p-8 rounded-2xl shadow-lg"
        >
          <h2 className="text-3xl font-bold mb-6 text-red-600">
            Start the Conversation
          </h2>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Name */}
            <input
              type="text"
              placeholder="Your Name"
              className="p-4 rounded-lg bg-black/5 text-black border border-gray-600  focus:outline-none focus:ring-2 focus:ring-[#FFD700] col-span-1"
            />

            {/* Email */}
            <input
              type="email"
              placeholder="Your Email"
              className="p-4 rounded-lg bg-black/5 text-black border border-gray-600  focus:outline-none focus:ring-2 focus:ring-[#FFD700] col-span-1"
            />

            {/* Company */}
            <input
              type="text"
              placeholder="Your Company"
              className="p-4 rounded-lg bg-black/5 text-black border border-gray-600 focus:outline-none focus:ring-2 focus:ring-[#FFD700] md:col-span-2"
            />

            {/* Message */}
            <textarea
              rows="4"
              placeholder="Your Message"
              className="p-4 rounded-lg bg-black/5 border border-gray-600  focus:outline-none focus:ring-2 focus:ring-[#FFD700] md:col-span-2"
            ></textarea>

            {/* Submit Button */}
            <button
              type="submit"
              className="md:col-span-2 bg-red-600 cursor-pointer  font-semibold py-3 px-6 rounded-lg hover:bg-red-500 text-white transition"
            >
              Start the Conversation
            </button>
          </form>
        </motion.div>

        {/* Direct Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="bg-white backdrop-blur-lg p-8 rounded-2xl shadow-lg"
        >
          <h3 className="text-2xl font-bold text-red-600 mb-4">
            Contact Us Directly
          </h3>
          <ul className="space-y-4 text-red-600">
            <li className="flex items-center gap-3">
              <Mail className="text-red-600" />
              <a href="mailto:bizzroids@gmail.com" className="hover:text-red-500">
                bizzroids@gmail.com
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Phone className="text-red-600" />
              <a href="tel:+1234567890" className="hover:text-red-500">
                +92 324-567890
              </a>
            </li>
            <li className="flex items-center gap-3">
              <Linkedin className="text-red-600" />
              <a
                href="https://linkedin.com/company/startup"
                target="_blank"
                className="hover:text-red-500"
              >
                LinkedIn
              </a>
            </li>
          </ul>
        </motion.div>
      </div>
    </section>
  );
}
