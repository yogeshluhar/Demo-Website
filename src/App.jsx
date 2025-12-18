import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faRocket, faUserTie, faLaptopCode, faGlobe, faChartLine } from "@fortawesome/free-solid-svg-icons";
import bgImage from "./assets/background-image.jpg";
import Navbar from "./components/Header";
import Hero from "./components/Hero";
import Gallery from "./components/Gallery";
import Process from "./components/Process";

export default function UniqueLanding() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Navbar scroll effect
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

 
  const features = [
    { title: "Real-World Projects", desc: "Sharpen high-impact skills.", icon: faLaptopCode, emoji: "💻" },
    { title: "Mentor-Driven Growth", desc: "Guided by industry experts.", icon: faUserTie, emoji: "🧑‍🏫" },
    { title: "Modern Tech Stack", desc: "Stay ahead with latest tech.", icon: faLaptopCode, emoji: "🛠️" },
    { title: "Remote Collaboration", desc: "Work globally with teams.", icon: faGlobe, emoji: "🌍" },
    { title: "Performance Mindset", desc: "Optimize every step.", icon: faChartLine, emoji: "⚡" },
    { title: "Career Acceleration", desc: "Boost your professional journey.", icon: faRocket, emoji: "🚀" },
  ];

  const processSteps = ["Apply", "Onboard", "Build", "Launch"];
  const processEmojis = ["📝", "🎯", "⚙️", "🚀"];

  return (
    <div
      className="font-montserrat text-white min-h-screen bg-no-repeat bg-cover bg-center relative overflow-x-hidden"
      style={{ backgroundImage: `url(${bgImage})` }}
    >
      {/* ================= NAVBAR ================= */}
      <Navbar />
      {/* ================= HERO ================= */}
      <Hero />


      {/* ================= STATS ================= */}
      <section className="relative py-20 bg-black/10 backdrop-blur-xl  overflow-hidden">
        {/* Blur */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2
                  w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">

            {[
              { value: "120+", label: "Projects Delivered" },
              { value: "80+", label: "Happy Clients" },
              { value: "5+", label: "Years Experience" },
              { value: "24/7", label: "Support" },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 border border-white/10 rounded-2xl p-8"
              >
                <h3 className="text-3xl sm:text-4xl font-bold text-white">
                  {stat.value}
                </h3>
                <p className="mt-2 text-sm text-white/60">
                  {stat.label}
                </p>
              </motion.div>
            ))}

          </div>
        </div>
      </section>


      {/* ================= FEATURES ================= */}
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
                <p className="text-white/70 leading-relaxed text-sm sm:text-base">
                  {f.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= PROCESS ================= */}
      <Process/>

      {/* ================= GALLERY ================= */}
      <Gallery />
      {/* ================= TESTIMONIALS ================= */}
      <section id="testimonials" className="relative py-24 bg-white/10 backdrop-blur-xl border-white/20">
        <div className="absolute -top-40 right-0 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-2xl mb-14">
            <h2 className="text-3xl sm:text-4xl font-bold">
              Trusted by Growing Teams
            </h2>
            <p className="mt-4 text-white/60">
              See what our clients say about working with us.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

            {[
              {
                name: "Amit Verma",
                role: "Startup Founder",
                text: "The team delivered exactly what we needed. Clean UI, scalable backend, and great communication.",
              },
              {
                name: "Neha Sharma",
                role: "Product Manager",
                text: "Professional approach, on-time delivery, and excellent support post launch.",
              },
              {
                name: "Rahul Mehta",
                role: "CTO",
                text: "One of the best development experiences we’ve had. Highly recommended.",
              },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                viewport={{ once: true }}
                className="bg-white/5 border border-white/10 rounded-2xl p-8"
              >
                <p className="text-white/70 leading-relaxed">
                  “{item.text}”
                </p>

                <div className="mt-6">
                  <h4 className="font-semibold">{item.name}</h4>
                  <span className="text-sm text-white/50">{item.role}</span>
                </div>
              </motion.div>
            ))}

          </div>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="relative py-24 bg-white/10 backdrop-blur-xl border-white/20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r
                  from-purple-600/20 to-indigo-600/20 blur-3xl" />

        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="bg-white/5 border border-white/10 rounded-3xl p-10 sm:p-14"
          >
            <h2 className="text-3xl sm:text-4xl font-bold">
              Ready to Build Something Great?
            </h2>

            <p className="mt-4 text-white/60 max-w-xl mx-auto">
              Let’s discuss your idea and turn it into a scalable digital product.
            </p>

            <div className="mt-10 flex flex-col sm:flex-row justify-center gap-4">
              <a
                href="#contact"
                className="px-8 py-3 rounded-lg font-semibold
                     bg-purple-600 hover:bg-purple-700 transition"
              >
                Start a Project
              </a>
              <a
                href="#contact"
                className="px-8 py-3 rounded-lg font-semibold
                     border border-white/20 hover:bg-white/5 transition"
              >
                Contact Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section
        id="contact"
        className="py-28 px-4 sm:px-6 overflow-hidden bg-white/10 backdrop-blur-xl border-t border-white/20 "
      >
        <div className="max-w-7xl mx-auto">

          {/* HEADER */}
          <div className="text-center mb-20">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-playfair">
              Contact Our Team
            </h2>
            <p className="mt-4 text-white/60 max-w-2xl mx-auto text-base sm:text-lg">
              Have a project in mind or need expert guidance?
              Our team will get back to you within 24 hours.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

            {/* LEFT – COMPANY INFO */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="lg:col-span-1 space-y-10"
            >
              <div>
                <h3 className="text-xl font-semibold mb-2">
                  Nexora Digital
                </h3>
                <p className="text-white/60 leading-relaxed">
                  A next-generation digital innovation studio helping teams
                  design, build and scale modern products.
                </p>
              </div>

              <div className="space-y-6">
                <div>
                  <p className="text-sm text-white/50 mb-1">Email</p>
                  <p className="text-white font-medium">
                    contact@nexora.io
                  </p>
                </div>

                <div>
                  <p className="text-sm text-white/50 mb-1">Business Hours</p>
                  <p className="text-white font-medium">
                    Mon – Fri, 10:00 AM – 7:00 PM IST
                  </p>
                </div>

                <div>
                  <p className="text-sm text-white/50 mb-1">Location</p>
                  <p className="text-white font-medium">
                    Remote • Serving Clients Worldwide
                  </p>
                </div>
              </div>
            </motion.div>

            {/* RIGHT – FORM */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-8 sm:p-12"
            >
              <form className="grid grid-cols-1 md:grid-cols-2 gap-6">

                {/* Name */}
                <div>
                  <label className="block text-sm mb-2 text-white/60">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-lg 
               bg-white/10 backdrop-blur-sm
               border border-white/20 text-white
               outline-none focus:border-purple-500 transition"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm mb-2 text-white/60">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full px-4 py-3 rounded-lg 
               bg-white/10 backdrop-blur-sm
               border border-white/20 text-white
               outline-none focus:border-purple-500 transition"
                  />
                </div>

                {/* Subject */}
                <div className="md:col-span-2">
                  <label className="block text-sm mb-2 text-white/60">
                    Subject
                  </label>
                  <input
                    type="text"
                    placeholder="Project inquiry / Collaboration"
                    className="w-full px-4 py-3 rounded-lg 
               bg-white/10 backdrop-blur-sm
               border border-white/20 text-white
               outline-none focus:border-purple-500 transition"
                  />
                </div>

                {/* Message */}
                <div className="md:col-span-2">
                  <label className="block text-sm mb-2 text-white/60">
                    Message
                  </label>
                  <textarea
                    rows="5"
                    placeholder="Tell us about your requirements..."
                    className="w-full px-4 py-3 rounded-lg 
               bg-white/10 backdrop-blur-sm
               border border-white/20 text-white
               outline-none focus:border-purple-500 transition"
                  />
                </div>

                {/* Button */}
                <div className="md:col-span-2 flex justify-end mt-4">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className="px-10 py-3 rounded-lg font-semibold
                         bg-purple-600 hover:bg-purple-700 transition"
                  >
                    Send Message
                  </motion.button>
                </div>

              </form>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= FOOTER ================= */}
      <footer className="relative py-20 bg-[#0f1424]/80 backdrop-blur-xl text-white font-montserrat overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 -left-20 w-72 h-72 bg-purple-600/20 rounded-full filter blur-3xl animate-blob mix-blend-multiply -z-10"></div>
        <div className="absolute bottom-0 -right-20 w-96 h-96 bg-indigo-600/20 rounded-full filter blur-3xl animate-blob animation-delay-2000 mix-blend-multiply -z-10"></div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 items-start">

            {/* Logo & Description */}
            <div className="space-y-4 md:col-span-1">
              <h2 className="text-2xl font-bold text-purple-400 font-playfair hover:scale-105 transition-transform duration-300">
                NEXORA
              </h2>
              <p className="text-white/70 text-sm sm:text-base leading-relaxed">
                Next-generation digital innovation studio crafting modern products that scale globally.
              </p>
            </div>

            {/* Quick Links */}
            <div className="flex flex-col space-y-3">
              <h3 className="text-lg font-semibold mb-2">Quick Links</h3>
              {["Vision", "Features", "Process", "Contact"].map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  className="text-white/70 hover:text-purple-400 transition-all duration-300 hover:translate-x-1"
                >
                  {link}
                </a>
              ))}
            </div>

            {/* Contact Info */}
            <div className="flex flex-col space-y-4">
              <h3 className="text-lg font-semibold mb-2">Contact</h3>
              <p className="text-white/70 text-sm">contact@nexora.io</p>
              <p className="text-white/70 text-sm">Mon – Fri, 10:00 AM – 7:00 PM IST</p>
              <p className="text-white/70 text-sm">Remote • Serving Clients Worldwide</p>
            </div>

            {/* Newsletter Signup */}
            <div className="flex flex-col space-y-4">
              <h3 className="text-lg font-semibold mb-2">Newsletter</h3>
              <p className="text-white/70 text-sm">Subscribe for updates and insights.</p>
              <div className="flex gap-2">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 outline-none focus:border-purple-400 transition"
                />
                <button className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 transition font-semibold">
                  Subscribe
                </button>
              </div>
            </div>

          </div>

          {/* Social Icons */}
          <div className="flex justify-center md:justify-end gap-6 mt-10 text-2xl">
            <a href="#" className="hover:text-purple-400 transition transform hover:scale-110">🐦</a>
            <a href="#" className="hover:text-purple-400 transition transform hover:scale-110">💼</a>
            <a href="#" className="hover:text-purple-400 transition transform hover:scale-110">📸</a>
          </div>

          {/* Bottom */}
          <div className="mt-12 border-t border-white/20 pt-6 text-center text-white/60 text-sm">
            © 2025 Nexora Digital. Crafted with passion & innovation ❤️
          </div>
        </div>
      </footer>

    </div>
  );
}
