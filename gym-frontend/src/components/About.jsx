import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section className="bg-[#f0f0f0] text-[#121212] overflow-hidden">
      <div className="container grid md:grid-cols-2 gap-16 items-center">
        <motion.div
           initial={{ opacity: 0, x: -50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
        >
          <h2 className="text-8xl mb-8 leading-[0.85] font-bold">A DECADE OF ALPHA PERFORMANCE</h2>
          <p className="text-xl text-gray-700 max-w-lg mb-8 leading-relaxed">
            For more than 10 years, ALPHA CORE has set the standard for high-performance training. From our humble beginnings as an underground warehouse gym to a worldwide phenomenon, we've remained true to our core mission: providing the ultimate environment for those who take their fitness seriously.
          </p>
          <p className="text-gray-500 max-w-md">
            Our facilities are equipped with the most diverse selection of elite-tier equipment in the region, including custom-engineered ALPHA machines not found anywhere else.
          </p>
        </motion.div>
        
        <motion.div 
           initial={{ opacity: 0, x: 50 }}
           whileInView={{ opacity: 1, x: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="relative group overflow-hidden"
        >
          <img 
            src="/training.png" 
            alt="Gym Evolution" 
            className="w-full grayscale group-hover:grayscale-0 transition-all duration-700"
          />
          <div className="absolute top-4 left-4 p-4 glass bg-black text-white mix-blend-difference">
            <span className="font-bold text-lg">EST. 2014</span>
          </div>
          <div className="absolute bottom-4 right-4 text-xs font-bold uppercase tracking-widest text-black/50">
            HEADQUARTERS - INDUSTRIAL DISTRICT
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;
