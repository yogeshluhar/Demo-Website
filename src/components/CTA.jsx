import React from "react";
import { motion } from "framer-motion";

const CTA = () => (
  <section className="relative py-24 bg-white/10 backdrop-blur-xl border-white/20 overflow-hidden">
    <div className="absolute inset-0 bg-gradient-to-r from-purple-600/20 to-indigo-600/20 blur-3xl" />
    <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="bg-white/5 border border-white/10 rounded-3xl p-10 sm:p-14"
      >
        <h2 className="text-3xl sm:text-4xl font-bold">Ready to Build Something Great?</h2>
        <p className="mt-4 text-white/60 max-w-xl mx-auto">
          Let’s discuss your idea and turn it into a scalable digital product.
        </p>
        <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
          <a href="#contact" className="px-8 py-3 rounded-lg font-semibold bg-purple-600 hover:bg-purple-700 transition">
            Start a Project
          </a>
          <a href="#contact" className="px-8 py-3 rounded-lg font-semibold border border-white/20 hover:bg-white/5 transition">
            Contact Us
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

export default CTA;
