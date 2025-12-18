import React from "react";
import { motion } from "framer-motion";
import "../App.css";

const processSteps = [
  "Research & Analysis",
  "Wireframing & Design",
  "Development",
  "Testing & Launch"
];

const processEmojis = ["🔍", "✏️", "💻", "🚀"];

const Process = () => {
  return (
    <section id="process" className="py-20 sm:py-28 px-4 sm:px-6 bg-black/10 backdrop-blur-xl">
      <div className="max-w-6xl mx-auto text-center">
        <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-12 sm:mb-16 font-playfair text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-white to-yellow-200">
          How It Works ⚙️
        </h3>

        {/* Horizontal scroll on mobile, grid on md+ */}
        <div className="flex md:grid md:grid-cols-4 gap-6 sm:gap-8 md:gap-12 overflow-x-auto md:overflow-x-visible scrollbar-hide py-2">
          {processSteps.map((step, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05 }}
              className="min-w-[60%] md:min-w-0 transition-all mr-4 md:mr-0"
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-4 sm:mb-5 rounded-full border border-white/20 flex items-center justify-center text-2xl sm:text-3xl font-bold text-white bg-white/5 backdrop-blur-md shadow-lg hover:shadow-2xl transition-shadow duration-300">
                <span>{processEmojis[i]}</span>
              </div>
              <h4 className="text-lg sm:text-xl font-semibold mb-2 text-white font-playfair">
                {step}
              </h4>
              <p className="text-white/70 text-sm sm:text-base px-2">
                Step-by-step execution flow to achieve your goals efficiently.
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
