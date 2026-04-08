"use client";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-24 px-6 md:px-10 bg-[#0a0a0f] text-white relative overflow-hidden">

      {/* Glow */}
      <div className="absolute w-[300px] h-[300px] bg-purple-500 opacity-20 blur-[120px] top-[-50px] left-[-50px]"></div>

      <div className="max-w-5xl mx-auto text-center">

        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold mb-6"
        >
          Let’s Build Something{" "}
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text">
            Great
          </span>
        </motion.h2>

        <p className="text-gray-400 mb-10 text-lg">
          Have a project idea? Let’s talk and make it real.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center gap-4">

          <button className="px-8 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:scale-105 hover:shadow-lg transition">
            Contact Us
          </button>

          <button className="px-8 py-3 rounded-lg border border-white/20 hover:border-purple-500 transition">
            WhatsApp
          </button>

        </div>

      </div>
    </section>
  );
}