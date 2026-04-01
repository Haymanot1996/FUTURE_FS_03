import React from 'react';
import { motion } from 'framer-motion';

const Benefits = () => {
  const benefits = [
    { title: 'MEDIA PLANNING TOOLS', description: 'Advanced tools to grow your local presence and reach the right audience.', icon: '📢' },
    { title: 'ONGOING FIELD SUPPORT', description: 'Expert guidance from our territory managers to keep your gym performing at its peak.', icon: '🛟' },
    { title: 'DIGITAL & IN-PERSON TRAINING', description: 'Comprehensive onboarding and continuous education for all your staff members.', icon: '💡' },
    { title: 'MARKETING ASSET LIBRARY', description: 'Access to thousands of high-end creative assets to represent the Vanguard brand.', icon: '📓' }
  ];

  return (
    <section className="bg-[#050505] text-white py-20 relative">
      <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--accent-color)] opacity-5 blur-[150px] rounded-full pointer-events-none"></div>
      <div className="container grid md:grid-cols-2 gap-20 items-center">
        <div className="max-w-xl relative z-10">
          <h4 className="font-bold tracking-widest text-gray-500 mb-4">WHY ALPHA CORE</h4>
          <h2 className="text-[7rem] leading-[0.8] font-bold mb-8">STRENGTH MEETS SUCCESS</h2>
          <p className="text-xl text-gray-400 leading-relaxed">
            As the most iconic fitness brand in the world, we offer our members and partners many benefits. Owning a Alpha Core franchise means joining a community that's shaping the fitness industry and inspiring people worldwide.
          </p>
        </div>

        <div className="space-y-12">
          {benefits.map((b, i) => (
            <motion.div 
               key={i}
               initial={{ opacity: 0, x: 20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="flex items-start gap-8 group"
            >
              <div className="w-20 h-20 rounded-full bg-black border border-[rgba(212,255,0,0.3)] text-[var(--accent-color)] flex-shrink-0 flex items-center justify-center text-3xl group-hover:neon-box group-hover:scale-110 transition-all duration-300 shadow-[0_0_15px_rgba(212,255,0,0.1)]">
                <span className="group-hover:neon-text transition-all duration-300">{b.icon}</span>
              </div>
              <div>
                <h3 className="text-3xl font-bold mb-2 tracking-tight">{b.title}</h3>
                <p className="text-gray-500 font-medium">{b.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Benefits;
