import React from "react";
import { motion } from "framer-motion";
import "../App.css";
const galleryImages = [
  "https://picsum.photos/id/1016/600/400",
  "https://picsum.photos/id/1016/600/400",
  "https://picsum.photos/id/1018/600/400",
  "https://picsum.photos/id/1020/600/400",
  "https://picsum.photos/id/1024/600/400",
  "https://picsum.photos/id/1025/600/400",
];

const Gallery = () => {
  return (
    <section
      id="gallery"
      className="py-20 sm:py-28 px-4 sm:px-6 bg-black/10 backdrop-blur-xl border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto text-center">
        <h3 className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-12 font-playfair text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 via-white to-yellow-200">
          Our Gallery 📸
        </h3>

        {/* Horizontal scroll on mobile, grid on desktop */}
        <div className="flex md:grid md:grid-cols-3 gap-6 sm:gap-10 overflow-x-auto md:overflow-x-visible scrollbar-hide py-2">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05, boxShadow: "0 25px 50px rgba(212,175,55,0.3)" }}
              className="min-w-[70%] sm:min-w-[50%] md:min-w-0 relative overflow-hidden rounded-2xl bg-white/5 backdrop-blur-md transition-all duration-300 cursor-pointer mr-4 md:mr-0"
            >
              <img
                src={img}
                alt={`Gallery ${i + 1}`}
                className="w-full h-64 sm:h-72 md:h-80 object-cover rounded-2xl transition-transform duration-300 hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity rounded-2xl">
                <p className="text-white font-semibold text-lg sm:text-xl">
                  Project {i + 1}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Gallery;
