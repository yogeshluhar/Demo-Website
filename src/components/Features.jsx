import React from "react";
import { motion } from "framer-motion";
import { faRocket, faUserTie, faLaptopCode, faGlobe, faChartLine } from "@fortawesome/free-solid-svg-icons";

const features = [
  { title: "Real-World Projects", desc: "Sharpen high-impact skills.", icon: faLaptopCode, emoji: "💻" },
  { title: "Mentor-Driven Growth", desc: "Guided by industry experts.", icon: faUserTie, emoji: "🧑‍🏫" },
  { title: "Modern Tech Stack", desc: "Stay ahead with latest tech.", icon: faLaptopCode, emoji: "🛠️" },
  { title: "Remote Collaboration", desc: "Work globally with teams.", icon: faGlobe, emoji: "🌍" },
  { title: "Performance Mindset", desc: "Optimize every step.", icon: faChartLine, emoji: "⚡" },
  { title: "Career Acceleration", desc: "Boost your professional journey.", icon: faRocket, emoji: "🚀" },
];

const Features = () => (
  <section id="features" className="py-20 sm:py-28 px-4 sm:px-6 bg-black/20 backdrop-blur-md">
    <div className="max-w-7xl mx-auto">
      <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-center mb-12 sm:mb-20 font-playfair">
        What Makes <span className="italic text-white/80">Nexora</span> Different ✨
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-10">
        {features.map((f, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -10, scale: 1.05, boxShadow: "0 20px 50px rgba(212,175,55,0.4)" }}
            className="bg-white/10 backdrop-blur-lg border border-white/20 p-6 sm:p-10 rounded-3xl transition-all duration-300"
          >
            <h4 className="font-bold text-lg sm:text-xl mb-2 sm:mb-3 text-white flex items-center gap-3">
              <span className="text-yellow-400">{f.emoji}</span> {f.title}
            </h4>
            <p className="text-white/70 leading-relaxed text-sm sm:text-base">{f.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Features;
