"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 md:px-10 bg-[#0f0f1a] text-white relative overflow-hidden">

      {/* Glow */}
      <div className="absolute w-[300px] h-[300px] bg-purple-500 opacity-20 blur-[100px] top-[-50px] right-[-50px]"></div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 md:gap-16 items-center">

        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative order-1 md:order-none"
        >
          <div className="backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-3 sm:p-4 shadow-xl">
            <Image
              src="/about-2.jpg"
              alt="Team working"
              width={500}
              height={400}
              className="rounded-xl object-cover w-full h-[250px] sm:h-[300px] md:h-[350px]"
            />
          </div>

          {/* Badge */}
          <div className="absolute -bottom-4 -left-4 text-xs sm:text-sm bg-[#0a0a0f] border border-purple-500/30 px-3 py-1 rounded-lg">
            💡 Creative Team
          </div>
        </motion.div>

        {/* TEXT */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="order-2 md:order-none"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-6 leading-tight">
            About{" "}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text">
              Us
            </span>
          </h2>

          <p className="text-gray-400 mb-4 text-base sm:text-lg leading-relaxed">
            We are a modern IT company focused on building powerful digital
            solutions. From websites to mobile apps and custom software,
            we help businesses grow faster with technology.
          </p>

          <p className="text-gray-400 mb-6 text-base sm:text-lg leading-relaxed">
            Our goal is to combine creativity with technology to deliver
            high-quality products that users love.
          </p>

          {/* Features */}
          <div className="grid grid-cols-2 gap-3 sm:gap-4">
            <div className="p-3 sm:p-4 rounded-xl bg-white/5 border border-white/10">
              🚀 Fast Delivery
            </div>
            <div className="p-3 sm:p-4 rounded-xl bg-white/5 border border-white/10">
              💼 Professional Work
            </div>
            <div className="p-3 sm:p-4 rounded-xl bg-white/5 border border-white/10">
              🎯 Client Focused
            </div>
            <div className="p-3 sm:p-4 rounded-xl bg-white/5 border border-white/10">
              ⚡ Modern Tech
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}