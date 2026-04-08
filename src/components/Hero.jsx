"use client";
import { motion } from "framer-motion";
import Image from "next/image";

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-between px-6 md:px-10 overflow-hidden bg-[#0a0a0f] text-white">

      {/* 🔥 Floating Glow Animation */}
      <motion.div
        animate={{ y: [0, -20, 0] }}
        transition={{ repeat: Infinity, duration: 4 }}
        className="absolute right-20 top-40 w-20 h-20 bg-purple-500 opacity-20 blur-2xl rounded-full"
      />

      {/* 🔥 Background Glow Effects */}
      <div className="absolute w-[500px] h-[500px] bg-purple-600 opacity-30 blur-[150px] top-[-100px] left-[-100px]"></div>
      <div className="absolute w-[400px] h-[400px] bg-pink-500 opacity-20 blur-[120px] bottom-[-100px] right-[-100px]"></div>

      {/* 🧱 CONTAINER */}
      <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between gap-12">

        {/* LEFT CONTENT */}
        <motion.div
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="max-w-xl z-10"
        >
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            We{" "}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text">
              design
            </span>{" "}
            your <br />
            feelings,{" "}
            <span className="bg-gradient-to-r from-pink-400 to-purple-400 text-transparent bg-clip-text">
              code
            </span>{" "}
            emotions
          </h1>

          <p className="mt-6 text-gray-300 text-lg">
            We create modern websites, mobile apps, and software solutions
            that help businesses grow and stand out.
          </p>

          <button className="mt-8 px-8 py-3 rounded-lg bg-gradient-to-r from-purple-500 to-pink-500 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/30 transition duration-300">
            All work
          </button>
        </motion.div>

        {/* RIGHT IMAGE SECTION */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
          className="relative flex items-center justify-center z-10"
        >

          {/* Glow behind image */}
          <div className="absolute w-72 h-72 bg-purple-500 opacity-20 blur-[120px] rounded-full"></div>

          {/* Glass Card */}
          <div className="relative backdrop-blur-xl bg-white/5 border border-white/10 rounded-2xl p-4 shadow-2xl">

            <Image
              src="/hero-2.jpg"
              alt="Modern website UI preview"
              width={500}
              height={350}
              className="rounded-xl object-cover"
            />

            {/* Floating mini cards */}
            <div className="absolute -top-6 -left-6 bg-[#0f0f1a] border border-purple-500/30 px-4 py-2 rounded-lg text-sm shadow-lg">
              🚀 Fast Delivery
            </div>

            <div className="absolute -bottom-6 -right-6 bg-[#0f0f1a] border border-pink-500/30 px-4 py-2 rounded-lg text-sm shadow-lg">
              💼 20+ Projects
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
}