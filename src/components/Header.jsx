import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Scroll listener for navbar color
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [isOpen]);

  const navItems = ["Vision", "Features", "Process", "Contact"];

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/90 backdrop-blur-md shadow-md"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <h1
            className={`font-playfair font-bold tracking-widest text-3xl transition-colors duration-300 text-purple-700`}
          >
            NEXORA
          </h1>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex gap-10 font-medium uppercase tracking-wide">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`relative pb-1 transition-colors duration-300 ${
                  scrolled
                    ? "text-black hover:text-purple-600"
                    : "text-white hover:text-purple-400"
                } after:content-[''] after:absolute after:left-0 after:-bottom-0 after:h-[2px] after:w-0 after:bg-purple-600 after:transition-all after:duration-300 hover:after:w-full`}
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Desktop CTA Button */}
          <button className="hidden md:inline-block px-6 py-2 rounded-full border border-purple-600 text-purple-600 font-semibold relative overflow-hidden group hover:text-white transition">
            <span className="relative z-10">Join Now 🚀</span>
            <span className="absolute inset-0 bg-purple-600 scale-x-0 group-hover:scale-x-100 transition-transform origin-left rounded-full" />
          </button>

          {/* Mobile Hamburger */}
          <button
            className={`md:hidden p-3 z-50 transition-colors duration-300 ${
              scrolled ? "text-black" : "text-white"
            }`}
            onClick={() => setIsOpen(!isOpen)}
          >
            <FontAwesomeIcon icon={isOpen ? faXmark : faBars} size="lg" />
          </button>
        </div>

        {/* Mobile Slide-in Menu */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "tween", duration: 0.35 }}
              className="fixed top-0 left-0 h-full w-full z-40 flex"
            >
              {/* Overlay */}
              <div
                className="absolute inset-0 bg-black/50"
                onClick={() => setIsOpen(false)}
              ></div>

              {/* Side Menu */}
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: 0 }}
                exit={{ x: "-100%" }}
                transition={{ type: "tween", duration: 0.35 }}
                className="relative bg-white w-80 h-full shadow-xl flex flex-col p-8 gap-8"
              >
                <h1 className="font-playfair font-bold text-3xl text-purple-700">
                  NEXORA
                </h1>

                <nav className="flex flex-col gap-6 mt-6">
                  {navItems.map((item) => (
                    <a
                      key={item}
                      href={`#${item.toLowerCase()}`}
                      onClick={() => setIsOpen(false)}
                      className="text-gray-900 text-xl font-semibold hover:text-purple-600 transition"
                    >
                      {item}
                    </a>
                  ))}
                </nav>

                <button className="mt-auto w-full py-3 rounded-full border border-purple-600 text-purple-600 font-semibold hover:bg-purple-600 hover:text-white transition">
                  Join Now 🚀
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
