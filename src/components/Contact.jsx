import React from "react";
import { motion } from "framer-motion";

const Contact = () => (
  <section id="contact" className="py-28 px-4 sm:px-6 overflow-hidden bg-white/10 backdrop-blur-xl border-t border-white/20">
    <div className="max-w-7xl mx-auto">
      {/* HEADER */}
      <div className="text-center mb-20">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-playfair">Contact Our Team</h2>
        <p className="mt-4 text-white/60 max-w-2xl mx-auto text-base sm:text-lg">
          Have a project in mind or need expert guidance? Our team will get back to you within 24 hours.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* LEFT – COMPANY INFO */}
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="lg:col-span-1 space-y-10">
          <div>
            <h3 className="text-xl font-semibold mb-2">Nexora Digital</h3>
            <p className="text-white/60 leading-relaxed">
              A next-generation digital innovation studio helping teams design, build and scale modern products.
            </p>
          </div>
          <div className="space-y-6">
            <div>
              <p className="text-sm text-white/50 mb-1">Email</p>
              <p className="text-white font-medium">contact@nexora.io</p>
            </div>
            <div>
              <p className="text-sm text-white/50 mb-1">Business Hours</p>
              <p className="text-white font-medium">Mon – Fri, 10:00 AM – 7:00 PM IST</p>
            </div>
            <div>
              <p className="text-sm text-white/50 mb-1">Location</p>
              <p className="text-white font-medium">Remote • Serving Clients Worldwide</p>
            </div>
          </div>
        </motion.div>

        {/* RIGHT – FORM */}
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }} className="lg:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-8 sm:p-12">
          <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm mb-2 text-white/60">Full Name</label>
              <input type="text" placeholder="John Doe" className="w-full px-4 py-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white outline-none focus:border-purple-500 transition" />
            </div>
            <div>
              <label className="block text-sm mb-2 text-white/60">Email Address</label>
              <input type="email" placeholder="john@example.com" className="w-full px-4 py-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white outline-none focus:border-purple-500 transition" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm mb-2 text-white/60">Subject</label>
              <input type="text" placeholder="Project inquiry / Collaboration" className="w-full px-4 py-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white outline-none focus:border-purple-500 transition" />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm mb-2 text-white/60">Message</label>
              <textarea rows="5" placeholder="Tell us about your requirements..." className="w-full px-4 py-3 rounded-lg bg-white/10 backdrop-blur-sm border border-white/20 text-white outline-none focus:border-purple-500 transition" />
            </div>
            <div className="md:col-span-2 flex justify-end mt-4">
              <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }} className="px-10 py-3 rounded-lg font-semibold bg-purple-600 hover:bg-purple-700 transition">
                Send Message
              </motion.button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  </section>
);

export default Contact;
