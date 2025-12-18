import React from "react";
import { motion } from "framer-motion";

const Hero = () => {
    return (
        <section className="min-h-screen flex flex-col items-center justify-center pt-28 px-4 sm:px-6 relative text-center">
            {/* Animated Background Blobs */}
            <div className="absolute top-0 left-0 w-72 h-72 bg-[#D4AF37]/20 rounded-full filter blur-3xl animate-blob mix-blend-multiply -z-10"></div>
            <div className="absolute bottom-10 right-0 w-96 h-96 bg-[#D4AF37]/30 rounded-full filter blur-3xl animate-blob animation-delay-2000 mix-blend-multiply -z-10"></div>
            <div className="absolute top-0 left-1/4 w-72 h-72 bg-yellow-500/20 rounded-full filter blur-3xl animate-blob mix-blend-multiply -z-10"></div>
            <div className="absolute top-20 right-1/4 w-96 h-96 bg-pink-500/20 rounded-full filter blur-3xl animate-blob animation-delay-2000 mix-blend-multiply -z-10"></div>
            <div className="absolute bottom-10 left-1/3 w-80 h-80 bg-purple-500/20 rounded-full filter blur-3xl animate-blob animation-delay-4000 mix-blend-multiply -z-10"></div>

            <motion.div
                initial={{ opacity: 0, y: 60 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1 }}
                className="max-w-4xl"
            >
                <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-extrabold leading-tight mb-6 sm:mb-8 tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-white to-yellow-200 drop-shadow-lg">
                    Build the <span className="italic">Future 🚀</span><br />
                    of Digital Products 🌟
                </h1>
                <p className="text-base sm:text-lg md:text-xl max-w-2xl mx-auto mb-8 sm:mb-12 leading-relaxed text-white/80">
                    Nexora is a next-generation innovation hub where developers and designers
                    collaborate to create scalable, meaningful digital solutions.
                </p>

                <div className="flex flex-col sm:flex-row justify-center gap-4 sm:gap-6 mt-6">
                    <motion.button
                        whileHover={{ scale: 1.05, backgroundColor: "#a855f7", color: "#fff" }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-white text-black px-8 py-3 rounded-full font-bold transition"
                    >
                        Get Started ✨
                    </motion.button>

                    <motion.button
                        whileHover={{ scale: 1.05, backgroundColor: "#a855f7", color: "#fff" }}
                        whileTap={{ scale: 0.95 }}
                        className="border border-white px-8 py-3 rounded-full font-bold transition"
                    >
                        Explore More 🔍
                    </motion.button>

                    <motion.button
                        whileHover={{ scale: 1.05, backgroundColor: "#a855f7", color: "#fff" }}
                        whileTap={{ scale: 0.95 }}
                        className="border-2 border-purple-500 text-purple-400 px-8 py-3 rounded-full font-bold hover:bg-purple-500 transition"
                    >
                        Join Our Community 🌐
                    </motion.button>
                </div>
            </motion.div>
        </section>
    );
};

export default Hero;
