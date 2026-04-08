"use client";
import { motion } from "framer-motion";
import Image from "next/image";

const projects = [
  {
    title: "E-Commerce Website",
    img: "/portfolio-1.webp",
  },
  {
    title: "Mobile App UI",
    img: "/portfolio-2.webp",
  },
  {
    title: "Dashboard System",
    img: "/portfolio-3.webp",
  },
];

export default function Portfolio() {
  return (
    <section id="portfolio" className="py-20 px-10 bg-[#0a0a0f] text-white">
      
      <motion.h2
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="text-4xl font-bold text-center mb-12"
      >
        Our <span className="text-pink-400">Work</span>
      </motion.h2>

      <div className="grid md:grid-cols-3 gap-8">
        {projects.map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ scale: 1.05 }}
            className="relative rounded-xl overflow-hidden group"
          >
            <Image
              src={item.img}
              alt={item.title}
              width={400}
              height={300}
              className="w-full h-[250px] object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition">
              <h3 className="text-lg font-semibold">{item.title}</h3>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}