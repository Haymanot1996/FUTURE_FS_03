import React from 'react';
import { Search, MapPin, Menu, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const navLinks = [
    { label: 'OUR STORY', href: '#about' },
    { label: 'NEWS', href: '#news' },
    { label: 'FRANCHISE', href: '#franchise' },
    { label: 'SHOP', href: '#shop' },
    { label: 'LOCATION', href: '#location' },
  ];

  return (
    <header className="glass fixed top-0 left-0 w-full z-50 py-4 px-8 flex justify-between items-center group/header backdrop-blur-md border-b border-white/5">
      <div className="flex items-center gap-12">
        <div className="logo text-3xl font-bold flex items-center gap-3 cursor-pointer group" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-10 h-10 bg-[var(--accent-color)] rounded-full flex items-center justify-center text-black group-hover:neon-box transition-all duration-300 shadow-[0_0_15px_rgba(212,255,0,0.5)]">A</div>
          <span className="text-white flex items-center gap-2">
            <span className="font-['Anton'] tracking-tighter text-3xl">ALPHA CORE</span>
            <span className="text-[var(--accent-color)] font-['Anton'] tracking-tighter text-3xl group-hover:neon-text transition-all duration-300">GYM</span>
          </span>
        </div>
        
        <nav className="hidden lg:flex items-center gap-10 font-bold text-sm tracking-widest text-white/70">
          {navLinks.map((link) => (
            <a key={link.label} href={link.href} className="hover:text-[var(--accent-color)] transition-all hover:scale-105">{link.label}</a>
          ))}
        </nav>
      </div>

      <div className="flex items-center gap-6">
        <a href="#location" className="btn-primary text-xs !py-3 !px-6 hidden sm:flex font-black tracking-widest transition-transform hover:scale-105">FIND A CLUB</a>
        <a href="#book" className="btn-outline text-xs !py-3 !px-6 bg-[var(--accent-color)] text-black !border-[var(--accent-color)] font-black hover:shadow-[0_0_20px_rgba(212,255,0,0.4)] transition-all hover:scale-105">FREE PASS</a>
        
        <button 
          className="lg:hidden text-white p-2 hover:bg-white/10 rounded-full transition-colors"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <Menu size={28} />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <motion.div 
          initial={{ opacity: 0, x: '100%' }}
          animate={{ opacity: 1, x: 0 }}
          className="fixed inset-0 bg-black z-[60] flex flex-col p-12 lg:hidden"
        >
          <div className="flex justify-between items-center mb-20">
             <div className="logo text-3xl font-bold flex items-center gap-2">
                <div className="w-10 h-10 bg-[var(--accent-color)] rounded-full flex items-center justify-center text-black">A</div>
                <span className="text-white uppercase font-['Anton']">Alpha Core</span>
             </div>
             <button onClick={() => setIsMenuOpen(false)} className="text-white text-4xl">&times;</button>
          </div>

          <nav className="flex flex-col gap-8">
            {navLinks.map((link) => (
              <a 
                key={link.label} 
                href={link.href} 
                onClick={() => setIsMenuOpen(false)}
                className="text-5xl font-black text-white hover:text-[var(--accent-color)] transition-all uppercase font-['Anton'] tracking-tighter"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-auto flex flex-col gap-4">
             <a href="#location" onClick={() => setIsMenuOpen(false)} className="btn-primary text-center py-6 text-xl">FIND A CLUB</a>
             <a href="#book" onClick={() => setIsMenuOpen(false)} className="btn-outline text-center py-6 text-xl text-white">GET FREE PASS</a>
          </div>
        </motion.div>
      )}
    </header>
  );
};

export default Header;
