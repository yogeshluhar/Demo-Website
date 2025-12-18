import React from "react";

const Footer = () => (
  <footer className="relative py-20 bg-[#0f1424]/80 backdrop-blur-xl text-white font-montserrat overflow-hidden">
    <div className="absolute top-0 -left-20 w-72 h-72 bg-purple-600/20 rounded-full filter blur-3xl animate-blob mix-blend-multiply -z-10"></div>
    <div className="absolute bottom-0 -right-20 w-96 h-96 bg-indigo-600/20 rounded-full filter blur-3xl animate-blob animation-delay-2000 mix-blend-multiply -z-10"></div>

    <div className="relative max-w-7xl mx-auto px-4 sm:px-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-8 items-start">
        {/* Logo & Description */}
        <div className="space-y-4 md:col-span-1">
          <h2 className="text-2xl font-bold text-purple-400 font-playfair hover:scale-105 transition-transform duration-300">NEXORA</h2>
          <p className="text-white/70 text-sm sm:text-base leading-relaxed">Next-generation digital innovation studio crafting modern products that scale globally.</p>
        </div>
        {/* Quick Links */}
        <div className="flex flex-col space-y-3">
          <h3 className="text-lg font-semibold mb-2">Quick Links</h3>
          {["Vision", "Features", "Process", "Contact"].map((link) => (
            <a key={link} href={`#${link.toLowerCase()}`} className="text-white/70 hover:text-purple-400 transition-all duration-300 hover:translate-x-1">{link}</a>
          ))}
        </div>
        {/* Contact Info */}
        <div className="flex flex-col space-y-4">
          <h3 className="text-lg font-semibold mb-2">Contact</h3>
          <p className="text-white/70 text-sm">contact@nexora.io</p>
          <p className="text-white/70 text-sm">Mon – Fri, 10:00 AM – 7:00 PM IST</p>
          <p className="text-white/70 text-sm">Remote • Serving Clients Worldwide</p>
        </div>
        {/* Newsletter */}
        <div className="flex flex-col space-y-4">
          <h3 className="text-lg font-semibold mb-2">Newsletter</h3>
          <p className="text-white/70 text-sm">Subscribe for updates and insights.</p>
          <div className="flex gap-2">
            <input type="email" placeholder="Enter your email" className="w-full px-4 py-2 rounded-lg bg-white/10 border border-white/20 text-white placeholder-white/50 outline-none focus:border-purple-400 transition" />
            <button className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 transition font-semibold">Subscribe</button>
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
);

export default Footer;
