import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-end justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="/hero-new.jpg" 
          alt="Alpha Core Fitness" 
          className="w-full h-full object-cover"
          style={{ objectPosition: 'center top' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent"></div>
      </div>

      <div className="container relative z-10 text-center pb-16">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-[var(--accent-color)] font-bold tracking-[0.3em] uppercase text-xl mb-4"
        >
          STRONGER STARTS HERE
        </motion.p>

        <div className="relative">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="text-[12rem] md:text-[18rem] leading-[0.8] font-black tracking-tighter uppercase text-white/5 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap"
            style={{ fontFamily: 'var(--header-font)' }}
          >
            VANGUARD
          </motion.h1>
          <motion.h2 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="text-8xl md:text-[12rem] font-bold tracking-tighter leading-none relative shadow-text uppercase"
          >
            ALPHA CORE <br /> <span className="text-[var(--accent-color)]">GYM</span>
          </motion.h2>
        </div>

        <div className="flex gap-8 justify-center mt-12">
          <button 
            onClick={() => document.getElementById('shop')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary !text-2xl !py-6 !px-12"
          >
            LEARN MORE
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
