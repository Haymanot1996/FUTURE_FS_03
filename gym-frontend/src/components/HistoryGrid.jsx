import React from 'react';
import { motion } from 'framer-motion';

const HistoryGrid = () => {
  return (
    <section className="bg-black py-0">
      <div className="grid md:grid-cols-4 grid-rows-2 h-[800px]">
        {/* Our Philosophy */}
        <div className="bg-[#dcd0bc] p-12 flex flex-col justify-between border-r border-b border-black">
          <div>
            <h4 className="text-black font-bold tracking-widest text-lg mb-2">OUR PHILOSOPHY</h4>
            <h2 className="text-6xl text-black leading-[0.8] mb-8 font-bold">LEGENDARY HISTORY</h2>
          </div>
          <div className="w-12 h-12 bg-black"></div>
        </div>

        {/* Text Box */}
        <div className="bg-[#ccbeaa] p-12 border-r border-b border-black text-[#222]">
          <p className="text-xl leading-relaxed mb-6">
            It all started with a big vision and even bigger passion. Our founder opened a small gym in Industrial District in 2014.
          </p>
          <p className="text-xl leading-relaxed">
            Since then, ALPHA CORE has become the worldwide mecca of high-performance physique development and raw power...
          </p>
        </div>

        {/* History Image 1 */}
        <div className="relative border-r border-b border-black overflow-hidden group">
          <img src="/training.png" alt="Legendary History" className="w-full h-full object-cover grayscale brightness-50 group-hover:brightness-100 group-hover:grayscale-0 transition-all duration-700" />
          <div className="absolute inset-0 bg-orange-900/10 mix-blend-overlay"></div>
        </div>

        {/* Logo/Icon Box */}
        <div className="bg-[#ccbeaa] flex items-center justify-center border-b border-black">
           <div className="text-black text-[120px] font-bold">A</div>
        </div>

        {/* Partnership Image */}
        <div className="relative border-r border-black overflow-hidden group">
           <img src="/news2.png" alt="Partnership" className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 transition-all duration-700" />
        </div>

        {/* No Judgments */}
        <div className="bg-black p-12 flex flex-col justify-center border-r border-black">
           <h2 className="text-6xl text-white leading-[0.8] font-bold">NO JUDGMENTS, ALL GOALS</h2>
        </div>

        {/* History Image 2 */}
        <div className="relative border-r border-black overflow-hidden group">
           <img src="/news3.png" alt="The Gold Standard" className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 transition-all duration-700" />
        </div>

        {/* Standard Box */}
        <div className="bg-[#dcd0bc] p-12 flex flex-col justify-center">
           <h2 className="text-6xl text-black leading-[0.8] font-bold">THE GOLD STANDARD</h2>
        </div>
      </div>
    </section>
  );
};

export default HistoryGrid;
