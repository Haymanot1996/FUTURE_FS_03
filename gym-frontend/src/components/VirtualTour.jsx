import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const VirtualTour = () => {
  const [activeSpot, setActiveSpot] = useState(null);

  const hotspots = [
    { id: 1, top: '45%', left: '30%', title: 'Cardio Suite', desc: 'State-of-the-art treadmills and elliptical machines.' },
    { id: 2, top: '65%', left: '60%', title: 'Free Weights', desc: 'Premium hex dumbbells and Olympic lifting racks.' },
    { id: 3, top: '50%', left: '80%', title: 'Strength Machines', desc: 'Hypertrophy-focused isolation equipment.' },
    { id: 4, top: '35%', left: '50%', title: 'Functional Zone', desc: 'Kettlebells, battle ropes, and open mat space.' }
  ];

  return (
    <section className="bg-black py-24 relative overflow-hidden" id="tour">
      <div className="container mb-12 text-center">
         <motion.h4 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-[var(--accent-color)] font-bold tracking-[0.3em] mb-4 text-sm"
          >
            EXPLORE THE FLOOR
          </motion.h4>
          <motion.h2 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-bold uppercase tracking-wide text-white"
          >
            Facility <span className="text-transparent" style={{ WebkitTextStroke: '2px white' }}>Tour</span>
          </motion.h2>
      </div>

      <div className="relative w-full max-w-7xl mx-auto h-[500px] md:h-[700px] rounded-2xl overflow-hidden border-4 border-[#222]">
        
        {/* Background Tour Image */}
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
          alt="Virtual Tour"
          className="w-full h-full object-cover grayscale-[30%] brightness-[0.6] cursor-crosshair transition-all duration-700 hover:brightness-[0.4]"
        />

        {/* Hotspots */}
        {hotspots.map((spot) => (
          <div 
            key={spot.id}
            className="absolute z-10"
            style={{ top: spot.top, left: spot.left }}
            onMouseEnter={() => setActiveSpot(spot.id)}
            onMouseLeave={() => setActiveSpot(null)}
          >
             {/* Hotspot Pulse Circle */}
             <div className="relative flex items-center justify-center cursor-pointer">
               <div className="absolute w-8 h-8 bg-white/50 rounded-full animate-ping"></div>
               <div className="relative w-5 h-5 bg-white rounded-full shadow-[0_0_15px_rgba(255,255,255,1)]"></div>
             </div>

             {/* Tooltip Popup */}
             <AnimatePresence>
               {activeSpot === spot.id && (
                 <motion.div
                   initial={{ opacity: 0, y: 10, scale: 0.9 }}
                   animate={{ opacity: 1, y: 0, scale: 1 }}
                   exit={{ opacity: 0, y: 10, scale: 0.9 }}
                   className="absolute top-10 left-1/2 -translate-x-1/2 min-w-[200px] bg-[#111] border border-[var(--accent-color)] p-4 rounded-xl shadow-[0_0_20px_rgba(212,255,0,0.2)] pointer-events-none z-50"
                 >
                   <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 bg-[#111] border-t border-l border-[var(--accent-color)] rotate-45"></div>
                   <h4 className="text-[var(--accent-color)] font-bold uppercase tracking-widest text-sm mb-2">{spot.title}</h4>
                   <p className="text-gray-300 text-xs leading-relaxed">{spot.desc}</p>
                 </motion.div>
               )}
             </AnimatePresence>
          </div>
        ))}

        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80 pointer-events-none"></div>
      </div>
    </section>
  );
};

export default VirtualTour;
