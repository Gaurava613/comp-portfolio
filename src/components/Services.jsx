"use client";
import { motion } from "framer-motion";

const services = [
  {
    title: "Web Development",
    desc: "Modern, fast and responsive websites using latest technologies.",
    icon: "🌐",
  },
  {
    title: "App Development",
    desc: "High performance mobile apps for Android & iOS.",
    icon: "📱",
  },
  {
    title: "UI/UX Design",
    desc: "Beautiful and user-friendly designs that convert users.",
    icon: "🎨",
  },
  {
    title: "Custom Software",
    desc: "Tailored solutions for your business needs.",
    icon: "⚙️",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-24 px-6 md:px-10 bg-[#0a0a0f] text-white relative overflow-hidden">

      {/* 🔥 Background Glow */}
      <div className="absolute w-[400px] h-[400px] bg-purple-500 opacity-20 blur-[120px] top-[-100px] left-[-100px]"></div>
      <div className="absolute w-[300px] h-[300px] bg-pink-500 opacity-20 blur-[100px] bottom-[-100px] right-[-100px]"></div>

      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-4xl md:text-5xl font-bold text-center mb-16"
        >
          Our{" "}
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 text-transparent bg-clip-text">
            Services
          </span>
        </motion.h2>

        {/* Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">

          {services.map((service, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.2 }}
              whileHover={{ y: -10 }}
              className="group relative p-6 rounded-2xl backdrop-blur-xl bg-white/5 border border-white/10 hover:border-purple-500/40 transition duration-300"
            >

              {/* Glow Hover Effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-purple-500/10 to-pink-500/10 opacity-0 group-hover:opacity-100 transition"></div>

              {/* Icon */}
              <div className="text-3xl mb-4">
                {service.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold mb-3 text-white group-hover:text-purple-300 transition">
                {service.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-sm leading-relaxed">
                {service.desc}
              </p>

              {/* Bottom Line Animation */}
              <div className="mt-6 h-[2px] w-0 bg-gradient-to-r from-purple-400 to-pink-400 group-hover:w-full transition-all duration-300"></div>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}