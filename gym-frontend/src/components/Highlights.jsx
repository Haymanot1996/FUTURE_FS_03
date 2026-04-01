import React from 'react';
import { motion } from 'framer-motion';

const Highlights = () => {
  const items = [
    { num: '01', title: 'GROUP FITNESS', desc: 'High-energy kettlebell and squat routines tailored to push your limits in a supportive group environment.', img: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=1000&auto=format&fit=crop' },
    { num: '02', title: 'FREE WEIGHTS', desc: 'A massive armory of premium hex dumbbells and Olympic plates designed for serious strength training.', img: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=1000&auto=format&fit=crop' },
    { num: '03', title: 'CORE TRAINING', desc: 'Dynamic medicine ball stabilization exercises and advanced customized core routines.', img: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1000&auto=format&fit=crop' },
    { num: '04', title: 'COMMUNITY', desc: 'Train with partners, share your victories, and become part of our elite fitness family.', img: 'https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1000&auto=format&fit=crop' },
    { num: '05', title: 'ELITE STRENGTH', desc: 'Isolate and conquer. From heavy one-arm rows to advanced hypertrophy machines.', img: 'https://images.unsplash.com/photo-1581009137042-c552e485697a?q=80&w=1000&auto=format&fit=crop' }
  ];

  return (
    <section className="bg-black py-0 h-[1000px] md:h-[600px] flex flex-col md:flex-row overflow-hidden border-t border-b border-[#222]">
      {items.map((item, i) => (
        <motion.div 
          key={i}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: i * 0.1 }}
          className="relative group border-b md:border-b-0 md:border-r border-[#222] last:border-0 overflow-hidden flex-1 hover:flex-[3] transition-all duration-700 ease-in-out cursor-pointer"
        >
          {/* Background Image */}
          <img 
            src={item.img} 
            alt={item.title} 
            className="absolute inset-0 w-full h-full object-cover grayscale blur-[2px] brightness-[0.2] group-hover:blur-0 group-hover:grayscale-0 group-hover:brightness-[0.6] transition-all duration-700 scale-105 group-hover:scale-100" 
          />
          
          {/* Base State: Number & Title */}
          <div className="absolute inset-0 flex flex-row md:flex-col items-center justify-center gap-6 group-hover:opacity-0 transition-opacity duration-500 delay-100">
             <div className="bg-[var(--accent-color)] text-black font-bold text-4xl md:text-6xl px-4 py-2 opacity-80" style={{ fontFamily: 'var(--header-font)' }}>{item.num}</div>
             <h3 className="text-white font-bold text-2xl md:text-3xl tracking-widest md:transform md:-rotate-90 uppercase whitespace-nowrap drop-shadow-[0_0_10px_rgba(255,255,255,0.8)]">
               {item.title}
             </h3>
          </div>
          
          {/* Hover State: Full Description */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-black/40 z-10 p-4 md:p-8">
             <div className="bg-[var(--accent-color)] text-black font-bold text-4xl md:text-6xl px-4 py-2 mb-6 neon-box shadow-[0_0_15px_rgba(212,255,0,0.3)] transform -translate-y-4 group-hover:translate-y-0 transition-all duration-500" style={{ fontFamily: 'var(--header-font)' }}>{item.num}</div>
             <h3 className="text-[var(--accent-color)] font-bold text-2xl md:text-4xl tracking-wide uppercase mb-4 drop-shadow-lg transform translate-y-4 group-hover:translate-y-0 transition-all duration-500">{item.title}</h3>
             <p className="text-gray-100 text-sm md:text-lg font-medium max-w-[90%] md:max-w-[70%] leading-relaxed glass p-6 rounded-xl transform translate-y-8 group-hover:translate-y-0 transition-all duration-700 delay-100">{item.desc}</p>
          </div>
          
        </motion.div>
      ))}
    </section>
  );
};

export default Highlights;
