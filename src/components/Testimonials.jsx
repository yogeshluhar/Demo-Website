import React from "react";
import { motion } from "framer-motion";

const testimonials = [
  { name: "Amit Verma", role: "Startup Founder", text: "The team delivered exactly what we needed. Clean UI, scalable backend, and great communication." },
  { name: "Neha Sharma", role: "Product Manager", text: "Professional approach, on-time delivery, and excellent support post launch." },
  { name: "Rahul Mehta", role: "CTO", text: "One of the best development experiences we’ve had. Highly recommended." },
];

const Testimonials = () => (
  <section id="testimonials" className="relative py-24 bg-white/10 backdrop-blur-xl border-white/20">
    <div className="absolute -top-40 right-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl" />
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
      <div className="max-w-2xl mb-14 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold">Trusted by Growing Teams</h2>
        <p className="mt-4 text-white/60">See what our clients say about working with us.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {testimonials.map((item, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            viewport={{ once: true }}
            className="bg-white/5 border border-white/10 rounded-2xl p-8"
          >
            <p className="text-white/70 leading-relaxed">“{item.text}”</p>
            <div className="mt-6">
              <h4 className="font-semibold">{item.name}</h4>
              <span className="text-sm text-white/50">{item.role}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Testimonials;
