import React from 'react';
import { motion } from 'framer-motion';

const VideoSection = () => {
  // A high-quality generic gym workout stock video for background
  const videoUrl = "https://assets.mixkit.co/videos/preview/mixkit-modern-gym-interior-empty-41589-large.mp4";

  return (
    <section className="relative h-[800px] flex items-center justify-center overflow-hidden py-0">
      <video 
        autoPlay 
        muted 
        loop 
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 brightness-50"
      >
        <source src={videoUrl} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="absolute inset-0 bg-black/40 z-[1]"></div>

      <div className="container relative z-10 text-center">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           className="max-w-4xl mx-auto"
        >
          <h2 className="text-9xl font-bold mb-8 leading-none">PREMIUM <span className="text-[var(--accent-color)] neon-text">MATERIALS</span></h2>
          <p className="text-2xl text-gray-200 mb-12">
            Alpha Core Gym features state-of-the-art equipment and elite-tier building materials designed for the ultimate performance experience. From custom-molded plates to Olympic-grade flooring.
          </p>
          <div className="grid md:grid-cols-3 gap-8">
             <div className="glass hover:neon-box transition-all duration-300 p-8 rounded-2xl group cursor-pointer">
                <h4 className="text-[var(--accent-color)] text-4xl mb-2 font-bold font-['Anton'] group-hover:neon-text transition-all duration-300">STAINLESS</h4>
                <p className="text-sm font-bold uppercase text-gray-400">Custom Racks</p>
             </div>
             <div className="glass hover:neon-box transition-all duration-300 p-8 rounded-2xl group cursor-pointer">
                <h4 className="text-[var(--accent-color)] text-4xl mb-2 font-bold font-['Anton'] group-hover:neon-text transition-all duration-300">KINETIC</h4>
                <p className="text-sm font-bold uppercase text-gray-400">Smart Flooring</p>
             </div>
             <div className="glass hover:neon-box transition-all duration-300 p-8 rounded-2xl group cursor-pointer">
                <h4 className="text-[var(--accent-color)] text-4xl mb-2 font-bold font-['Anton'] group-hover:neon-text transition-all duration-300">TITAN</h4>
                <p className="text-sm font-bold uppercase text-gray-400">Plate Loads</p>
             </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default VideoSection;
