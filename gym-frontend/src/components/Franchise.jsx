import React from 'react';
import { motion } from 'framer-motion';

const Franchise = () => {
  return (
    <section id="franchise" className="relative h-[700px] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="/hero.png" 
          alt="Franchise" 
          className="w-full h-full object-cover brightness-50 blur-[2px]"
        />
        <div className="absolute inset-0 bg-black/60"></div>
      </div>

      <div className="container relative z-10 text-center">
        <motion.h1 
           initial={{ opacity: 0, scale: 0.9 }}
           whileInView={{ opacity: 1, scale: 1 }}
           viewport={{ once: true }}
           className="text-[12rem] font-bold text-white/10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 leading-none whitespace-nowrap"
           style={{ fontFamily: 'var(--header-font)' }}
        >
          FRANCHISE
        </motion.h1>

        <motion.div
           initial={{ opacity: 0, y: 50 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="max-w-4xl mx-auto"
        >
          <h2 className="text-9xl mb-12 leading-tight font-bold">ALPHA CORE FRANCHISE</h2>
          
          <div className="flex flex-col items-center gap-12">
            <p className="text-2xl text-gray-300 max-w-2xl">
              Alpha Core offers franchising opportunities both domestically and around the world. Join our legacy of strength.
            </p>
            <button 
              onClick={() => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })}
              className="btn-primary !text-2xl !py-6 !px-12 bg-[var(--accent-color)] hover:scale-110"
            >
               LET'S TALK
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Franchise;
