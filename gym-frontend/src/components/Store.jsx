import { Plus, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Store = () => {
  return (
    <section id="shop" className="bg-[#0a0a0a] text-white py-24 overflow-hidden relative">
      {/* Grid Pattern Background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none" 
           style={{ 
             backgroundImage: 'radial-gradient(circle, #ffffff 1px, transparent 1px)', 
             backgroundSize: '80px 80px' 
           }}>
      </div>

      <div className="container text-center mb-16 relative z-10">
        <h2 className="text-4xl md:text-5xl font-black tracking-widest uppercase font-['Anton'] mb-4 opacity-90">
          EXPLORE ALPHA CORE STORE
        </h2>
      </div>

      <div className="container grid md:grid-cols-3 gap-12 relative z-10">
        {/* Card 1: Personal Training */}
        <div className="flex flex-col group">
          <div className="w-full h-[350px] mb-8 overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]">
             <img 
               src="https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?q=80&w=2000&auto=format&fit=crop" 
               alt="Personal Training" 
               className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
             />
          </div>
          <div className="flex flex-col items-start px-2">
             <h3 className="text-7xl font-black mb-6 tracking-tighter uppercase font-['Anton'] leading-tight">PERSONAL TRAINING</h3>
             <p className="text-gray-400 mb-8 max-w-[340px] text-left leading-relaxed text-sm tracking-wide">
               Expertly guided sessions tailored to your goals. Our elite trainers ensure every movement is precise and effective.
             </p>
             <button 
               onClick={() => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })}
               className="text-white font-bold uppercase tracking-widest text-sm flex items-center gap-2 hover:gap-4 transition-all hover:text-[var(--accent-color)]"
             >
                LEARN MORE <span className="text-2xl text-[var(--accent-color)] font-light">+</span>
             </button>
          </div>
        </div>

        {/* Card 2: Group Classes */}
        <div className="flex flex-col group">
          <div className="w-full h-[350px] mb-8 overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]">
             <img 
               src="https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2000&auto=format&fit=crop" 
               alt="Group Classes" 
               className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
             />
          </div>
          <div className="flex flex-col items-start px-2">
             <h3 className="text-7xl font-black mb-6 tracking-tighter uppercase font-['Anton'] leading-tight">GROUP CLASSES</h3>
             <p className="text-gray-400 mb-8 max-w-[340px] text-left leading-relaxed text-sm tracking-wide">
               Fuel your ambition with high-energy group vibes. Join a community that pushes boundaries of what's possible together.
             </p>
             <button 
               onClick={() => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })}
               className="text-white font-bold uppercase tracking-widest text-sm flex items-center gap-2 hover:gap-4 transition-all hover:text-[var(--accent-color)]"
             >
                LEARN MORE <span className="text-2xl text-[var(--accent-color)] font-light">+</span>
             </button>
          </div>
        </div>

        {/* Card 3: Accessories */}
        <div className="flex flex-col group">
          <div className="w-full h-[350px] mb-8 overflow-hidden grayscale group-hover:grayscale-0 transition-all duration-700 hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]">
             <img 
               src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000&auto=format&fit=crop" 
               alt="Accessories" 
               className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
             />
          </div>
          <div className="flex flex-col items-start px-2">
             <h3 className="text-7xl font-black mb-6 tracking-tighter uppercase font-['Anton'] leading-tight">ACCESSORIES</h3>
             <p className="text-gray-400 mb-8 max-w-[340px] text-left leading-relaxed text-sm tracking-wide">
               From performance gear to daily essentials. Elevate your training standard with Alpha Core's premium gear line.
             </p>
             <button 
               onClick={() => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })}
               className="text-white font-bold uppercase tracking-widest text-sm flex items-center gap-2 hover:gap-4 transition-all hover:text-[var(--accent-color)]"
             >
                LEARN MORE <span className="text-2xl text-[var(--accent-color)] font-light">+</span>
             </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Store;
