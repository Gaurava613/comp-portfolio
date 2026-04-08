"use client";
import { motion } from "framer-motion";

const stats = [
    { number: "20+", label: "Projects" },
    { number: "10+", label: "Clients" },
    { number: "5+", label: "Technologies" },
];

export default function Stats() {
    return (
        <section className="py-24 bg-[#0a0a0f] text-white">

            <h2 className="text-4xl md:text-5xl font-bold text-center mb-16">
                Our <span className="text-purple-400">Achievements</span>
            </h2>

            <div className="flex flex-wrap justify-center gap-12">

                {stats.map((item, i) => (
                    <div key={i} className="relative w-80 h-80 flex items-center justify-center">

                        {/* 🔥 Rotating Border */}
                        <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ repeat: Infinity, duration: 6, ease: "linear" }}
                            className="absolute w-full h-full rounded-full border border-purple-500/30"
                        >
                            {/* Small moving dots */}
                            <div className="absolute top-0 left-1/2 w-3 h-3 bg-purple-500 rounded-full -translate-x-1/2"></div>
                            {/* <div className="absolute right-0 top-1/2 w-3 h-3 bg-pink-500 rounded-full -translate-y-1/2"></div>
                            <div className="absolute left-0 top-1/2 w-3 h-3 bg-purple-500 rounded-full -translate-y-1/2"></div> */}
                            <div className="absolute bottom-0 left-1/2 w-3 h-3 bg-pink-500 rounded-full -translate-x-1/2"></div>

                        </motion.div>

                        {/* Glass Circle */}
                        <div className="w-70 h-70 rounded-full backdrop-blur-lg bg-white/5 border border-white/10 flex flex-col items-center justify-center shadow-lg">
                            <h3 className="text-3xl font-bold text-purple-400">
                                {item.number}
                            </h3>
                            <p className="text-gray-400 text-sm">{item.label}</p>
                        </div>

                    </div>
                ))}

            </div>
        </section>
    );
}