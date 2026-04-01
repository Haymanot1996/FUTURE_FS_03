import React from 'react';
import { motion } from 'framer-motion';

const Booking = () => {
  const [submitted, setSubmitted] = React.useState(false);
  const [loading, setLoading] = React.useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <section id="book" className="bg-black text-white py-0 overflow-hidden">
      <div className="grid md:grid-cols-2">
        {/* Left: Beautiful Image / Hero Visual */}
        <div className="relative h-[800px] overflow-hidden group">
          <img 
            src="https://images.unsplash.com/photo-1593079831268-3381b0db4a77?q=80&w=2069&auto=format&fit=crop" 
            alt="Gym Booking" 
            className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-1000 scale-110 group-hover:scale-100"
          />
          <div className="absolute inset-0 flex flex-col justify-end p-20">
             <h2 className="text-[10rem] font-bold leading-[0.7] text-[var(--accent-color)] mb-8" style={{ fontFamily: 'var(--header-font)' }}>LEGACY</h2>
             <p className="text-2xl text-gray-400 max-w-md">Start your transformation today. Join the elite community at Alpha Core Gym.</p>
          </div>
        </div>

        {/* Right: The Form */}
        <div className="p-20 flex flex-col justify-center bg-[#0a0a0a] relative overflow-hidden">
          {submitted ? (
            <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               className="text-center p-12 border-2 border-[var(--accent-color)] rounded-3xl bg-white/5 backdrop-blur-xl"
            >
               <div className="w-24 h-24 bg-[var(--accent-color)] rounded-full flex items-center justify-center mx-auto mb-8 text-black shadow-[0_0_30px_rgba(212,255,0,0.4)]">
                 <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
               </div>
               <h3 className="text-4xl font-bold mb-4 uppercase font-['Anton']">BOOKING REQUESTED!</h3>
               <p className="text-gray-400 text-lg mb-8">Our team will contact you within the next 24 hours to schedule your first session. Welcome to the elite.</p>
               <button onClick={() => setSubmitted(false)} className="text-[var(--accent-color)] font-bold uppercase tracking-widest text-sm hover:underline">
                 BOOK ANOTHER SESSION
               </button>
            </motion.div>
          ) : (
            <>
              <h3 className="text-5xl font-bold mb-12 uppercase font-['Anton'] tracking-tight">BOOK YOUR FIRST SESSION</h3>
              
              <form className="space-y-12" onSubmit={handleSubmit}>
                <div className="grid md:grid-cols-2 gap-10">
                  <div className="flex flex-col gap-3">
                    <label className="text-sm font-bold tracking-widest text-gray-500 uppercase">FULL NAME</label>
                    <input 
                      required 
                      type="text" 
                      placeholder="John Doe" 
                      className="w-full bg-[#111] border-2 border-transparent border-b-gray-800 p-6 outline-none focus:border-b-[var(--accent-color)] transition-all text-white placeholder:text-gray-700 rounded-t-lg" 
                    />
                  </div>
                  <div className="flex flex-col gap-3">
                    <label className="text-sm font-bold tracking-widest text-gray-500 uppercase">EMAIL ADDRESS</label>
                    <input 
                      required 
                      type="email" 
                      placeholder="john@example.com" 
                      className="w-full bg-[#111] border-2 border-transparent border-b-gray-800 p-6 outline-none focus:border-b-[var(--accent-color)] transition-all text-white placeholder:text-gray-700 rounded-t-lg" 
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-10">
                  <div className="flex flex-col gap-3">
                    <label className="text-sm font-bold tracking-widest text-gray-500 uppercase">PHONE NUMBER</label>
                    <div className="flex items-center gap-0 bg-[#111] border-2 border-transparent border-b-gray-800 focus-within:border-b-[var(--accent-color)] transition-all rounded-t-lg overflow-hidden">
                       <span className="p-6 text-gray-400 font-bold border-r border-gray-800">🇪🇹 +251</span>
                       <input 
                         required 
                         type="tel" 
                         maxLength={9} 
                         placeholder="91-XXX-XXXX" 
                         className="bg-transparent p-6 outline-none w-full text-white placeholder:text-gray-700" 
                       />
                    </div>
                  </div>
                  <div className="flex flex-col gap-3">
                    <label className="text-sm font-bold tracking-widest text-gray-500 uppercase">PREFERRED CITY</label>
                    <input 
                      required 
                      type="text" 
                      placeholder="Addis Ababa" 
                      className="w-full bg-[#111] border-2 border-transparent border-b-gray-800 p-4 p-6 outline-none focus:border-b-[var(--accent-color)] transition-all text-white placeholder:text-gray-700 rounded-t-lg" 
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-3">
                  <label className="text-sm font-bold tracking-widest text-gray-500 uppercase">SELECT PLAN</label>
                  <div className="relative">
                    <select className="w-full bg-[#111] border-2 border-transparent border-b-gray-800 p-6 outline-none focus:border-b-[var(--accent-color)] transition-all text-white appearance-none cursor-pointer rounded-t-lg">
                       <option className="bg-black">Trial Session (Free)</option>
                       <option className="bg-black">Monthly Membership</option>
                       <option className="bg-black">Annual Ultra Access</option>
                    </select>
                    <div className="absolute right-6 top-1/2 -translate-y-1/2 pointer-events-none text-gray-500">
                       <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-4 pt-4">
                  <input type="checkbox" id="privacy" required className="w-6 h-6 rounded border-gray-800 accent-[var(--accent-color)] cursor-pointer" />
                  <label htmlFor="privacy" className="text-base text-gray-400 font-medium cursor-pointer hover:text-white transition-colors">I agree to the privacy policy and want to receive news.</label>
                </div>

                <button 
                  disabled={loading} 
                  className="btn-primary w-full !py-8 !text-2xl mt-8 flex items-center justify-center gap-4 shadow-2xl hover:scale-[1.02] active:scale-95 transition-all"
                >
                  {loading ? (
                    <div className="w-8 h-8 border-4 border-black border-t-transparent animate-spin rounded-full"></div>
                  ) : (
                    "GET YOUR FREE PASS"
                  )}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default Booking;
