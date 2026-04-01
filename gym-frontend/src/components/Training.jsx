import { Plus, ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Training = () => {
  const cards = [
    { 
      title: 'Personal Training', 
      description: "Achieve your fitness goals with ALPHA CORE's personal training. Our expert trainers design customized programs tailored to your specific physiology and long-term objectives.", 
      image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=2000&auto=format&fit=crop',
      color: 'text-white' 
    },
    { 
      title: 'Group Classes', 
      description: "Join our fun, energetic group classes like PowerFlow & HIIT-Zone that cater to all fitness levels. Whether you're into strength, cardio, or mobility, we have a class for you.", 
      image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?q=80&w=2000&auto=format&fit=crop',
      color: 'text-white' 
    },
    { 
      title: 'Achieve Your Goals', 
      description: "ALPHA CORE offers training for everyone, from beginners to elite pros. Whether using free weights to build raw strength or high-tech cardio suites, we help you win.", 
      image: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2000&auto=format&fit=crop',
      color: 'text-white' 
    }
  ];

  return (
    <section id="training" className="bg-[#121212] py-20 px-4 md:px-20 overflow-hidden">
      <div className="flex justify-between items-center mb-16 container">
         <h2 className="text-6xl md:text-8xl">TRAINING AT <span className="text-[var(--accent-color)]">ALPHA CORE</span></h2>
         <div className="flex gap-4">
            <button className="w-12 h-12 border border-white flex items-center justify-center hover:bg-white hover:text-black transition-all text-white">
                <ChevronLeft size={24} />
            </button>
            <button className="w-12 h-12 border border-white flex items-center justify-center hover:bg-[var(--accent-color)] hover:text-black transition-all text-white hover:border-[var(--accent-color)]">
                <ChevronRight size={24} />
            </button>
         </div>
      </div>

      <div className="grid md:grid-cols-3 gap-8 container overflow-visible">
        {cards.map((card, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.2 }}
            className={`relative ${card.color} p-12 min-h-[500px] flex flex-col justify-between group transition-all duration-500 hover:-translate-y-4 overflow-hidden`}
          >
            {/* Background Image and Overlay */}
            <div className="absolute inset-0 z-0">
               <img 
                 src={card.image} 
                 alt={card.title} 
                 className="w-full h-full object-cover grayscale brightness-[0.3] group-hover:grayscale-0 group-hover:brightness-50 group-hover:scale-110 transition-all duration-1000"
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent"></div>
            </div>

            <div className="relative z-10">
              <h3 className="text-4xl mb-6 font-bold uppercase font-['Anton'] tracking-tighter">{card.title}</h3>
              <p className="text-gray-300 font-medium leading-relaxed max-w-[90%]">{card.description}</p>
            </div>
            
            <button 
              onClick={() => document.getElementById('book')?.scrollIntoView({ behavior: 'smooth' })}
              className="relative z-10 flex items-center gap-2 mt-8 font-bold text-[var(--accent-color)] hover:translate-x-2 transition-transform uppercase tracking-widest text-sm"
            >
              LEARN MORE
              <Plus size={20} className="group-hover:rotate-90 transition-transform duration-300" />
            </button>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Training;
