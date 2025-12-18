import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faXmark } from "@fortawesome/free-solid-svg-icons";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "auto";
  }, [isOpen]);

  const navItems = ["Vision", "Features", "Process", "Contact"];

  return (
    <>
      {/* ================= NAVBAR ================= */}
      <header
        className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 ${
          scrolled || isOpen
            ? "bg-white/95 backdrop-blur-md shadow-lg"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20">
          <h1 className="font-playfair font-bold tracking-widest text-3xl text-purple-700">
            NEXORA
          </h1>

          {/* Desktop Menu */}
          <nav className="hidden md:flex gap-10 font-medium uppercase tracking-wide">
            {navItems.map((item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className={`relative pb-1 transition-colors duration-300 ${
                  scrolled || isOpen
                    ? "text-black hover:text-purple-600"
                    : "text-white hover:text-purple-400"
                } after:content-[''] after:absolute after:left-0 after:-bottom-0 after:h-[2px] after:w-0 after:bg-purple-600 after:transition-all after:duration-300 hover:after:w-full`}
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Hamburger */}
          <button
            className={`md:hidden p-3 transition-colors duration-300 ${
              scrolled || isOpen ? "text-black" : "text-white"
            }`}
            onClick={() => setIsOpen(true)}
          >
            <FontAwesomeIcon icon={faBars} size="lg" />
          </button>
        </div>
      </header>

      {/* ================= MOBILE MENU ================= */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Overlay */}
            <motion.div
              className="fixed inset-0 bg-black/30 z-50"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
            />

            {/* Sidebar */}
            <motion.div
              className="fixed top-0 left-0 w-80 h-full bg-white z-50 shadow-xl p-8"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ duration: 0.35 }}
            >
              {/* Close Icon */}
              <button
                className="absolute top-6 right-6 text-gray-700 hover:text-purple-600 text-xl"
                onClick={() => setIsOpen(false)}
              >
                <FontAwesomeIcon icon={faXmark} />
              </button>

              <h1 className="font-playfair font-bold text-3xl text-purple-700">
                NEXORA
              </h1>

              <nav className="flex flex-col gap-6 mt-10">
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
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
