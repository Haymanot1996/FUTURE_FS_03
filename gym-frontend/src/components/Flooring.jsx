import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Zap, Wind, Award } from 'lucide-react';

const Flooring = () => {
  const features = [
    { icon: <Shield size={24} />, title: "Ultra Durable", desc: "Military-grade rubber designed to withstand heavy Olympic drops." },
    { icon: <Zap size={24} />, title: "Shock Absorb", desc: "Advanced impact reduction technology to protect your joints and subfloor." },
    { icon: <Wind size={24} />, title: "Eco-Friendly", desc: "Non-toxic, low-odor materials certified for indoor air quality." },
    { icon: <Award size={24} />, title: "Pro Grade", desc: "Trusted by elite athletes and commercial facilities worldwide." }
  ];

  return (
    <section className="bg-black py-24 relative overflow-hidden" id="flooring">
      {/* Background Decorative Text */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 text-[15rem] font-bold text-white/5 uppercase select-none pointer-events-none whitespace-nowrap leading-none tracking-tighter">
        SURFACE
      </div>

      <div className="container relative z-10">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h4 className="text-[var(--accent-color)] font-bold tracking-[0.4em] mb-4 text-sm uppercase">Engineered for Performance</h4>
            <h2 className="text-5xl md:text-7xl font-bold text-white uppercase mb-8 leading-tight">
              The Gym Flooring <span className="text-transparent" style={{ WebkitTextStroke: '2px var(--accent-color)' }}>Specialist</span>
            </h2>
            <p className="text-gray-300 text-lg mb-12 max-w-xl leading-relaxed">
              Premium rubber flooring trusted by pros — now designed for your home. Elevate your training space with the foundation of champions.
            </p>

            <div className="grid grid-cols-2 gap-8 mb-12">
              {features.map((f, i) => (
                <div key={i} className="flex flex-col gap-3">
                  <div className="text-[var(--accent-color)]">{f.icon}</div>
                  <h5 className="text-white font-bold uppercase tracking-widest text-sm">{f.title}</h5>
                  <p className="text-gray-500 text-xs">{f.desc}</p>
                </div>
              ))}
            </div>

            <button className="btn-primary">
              Shop Flooring Collection
            </button>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotateY: 20 }}
            whileInView={{ opacity: 1, scale: 1, rotateY: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative"
          >
            {/* Main Image Container */}
            <div className="relative rounded-2xl overflow-hidden border-4 border-[#222] shadow-[0_0_50px_rgba(212,255,0,0.15)] group">
              <img 
                src="https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop" 
                alt="Gym Flooring Detail" 
                className="w-full aspect-[4/5] object-cover filter grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
              
              {/* Product Badge */}
              <div className="absolute bottom-8 right-8 glass p-6 rounded-xl flex flex-col gap-2 border-[var(--accent-color)]/30 max-w-[200px]">
                 <span className="text-[var(--accent-color)] font-bold text-xs uppercase tracking-widest">Featured Material</span>
                 <h4 className="text-white font-bold text-xl uppercase">Armor Grip Pro</h4>
                 <p className="text-gray-400 text-[10px]">10mm Recycled High-Density Rubber</p>
                 <div className="h-1 w-full bg-[#333] rounded-full overflow-hidden mt-2">
                    <div className="h-full w-3/4 bg-[var(--accent-color)]"></div>
                 </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-10 -right-10 w-40 h-40 bg-[var(--accent-color)] opacity-10 rounded-full blur-3xl -z-10"></div>
            <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-[var(--accent-color)] opacity-5 rounded-full blur-3xl -z-10"></div>
            
            {/* Hexagon Pattern Overlay */}
            <div className="absolute inset-0 opacity-10 pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'radial-gradient(circle, var(--accent-color) 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Flooring;
