import { motion } from 'framer-motion';

const Footer = () => {
  return (
    <footer className="bg-black text-white py-12 px-8 border-t border-[#333]">
      <div className="container grid md:grid-cols-4 gap-12 mb-12">
        <div className="col-span-1">
          <div className="logo text-3xl font-bold flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-[var(--accent-color)] rounded-full flex items-center justify-center text-black">A</div>
            <span>ALPHA CORE <span className="text-[var(--accent-color)]">GYM</span></span>
          </div>
          <p className="text-gray-500 mb-6">The elite standard in high-performance bodybuilding and fitness. Est. 2014, Industrial District.</p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 flex items-center justify-center border border-gray-700 hover:bg-[var(--accent-color)] hover:text-black transition-all">FB</a>
            <a href="#" className="w-10 h-10 flex items-center justify-center border border-gray-700 hover:bg-[var(--accent-color)] hover:text-black transition-all">IG</a>
            <a href="#" className="w-10 h-10 flex items-center justify-center border border-gray-700 hover:bg-[var(--accent-color)] hover:text-black transition-all">XT</a>
          </div>
        </div>

        <div className="col-span-1">
          <h4 className="font-bold mb-6 text-sm tracking-widest text-gray-400">QUICK LINKS</h4>
          <ul className="space-y-4 text-gray-500 font-bold">
            <li><a href="#" className="hover:text-white transition-all">LOCATIONS</a></li>
            <li><a href="#" className="hover:text-white transition-all">TRAINING PROGRAMS</a></li>
            <li><a href="#" className="hover:text-white transition-all">MEMBERSHIP</a></li>
            <li><a href="#" className="hover:text-white transition-all">CORPORATE WELLNESS</a></li>
          </ul>
        </div>

        <div className="col-span-1">
          <h4 className="font-bold mb-6 text-sm tracking-widest text-gray-400">SUPPORT</h4>
          <ul className="space-y-4 text-gray-500 font-bold">
            <li><a href="#" className="hover:text-white transition-all">CONTACT US</a></li>
            <li><a href="#" className="hover:text-white transition-all">FAQs</a></li>
            <li><a href="#" className="hover:text-white transition-all">CAREERS</a></li>
            <li><a href="#" className="hover:text-white transition-all">FRANCHISING</a></li>
          </ul>
        </div>

        <div className="col-span-1">
          <h4 className="font-bold mb-6 text-sm tracking-widest text-gray-400">NEWSLETTER</h4>
          <p className="text-gray-500 mb-4">Join the Alpha Core elite to receive the latest training updates and exclusive offers.</p>
          <div className="flex">
            <input 
              type="email" 
              placeholder="ENTER EMAIL" 
              className="bg-[#111] border border-gray-800 p-3 flex-1 text-white focus:border-[var(--accent-color)] outline-none"
            />
            <button className="bg-[var(--accent-color)] text-black font-bold px-6 py-3 hover:translate-x-1 transition-all">JOIN</button>
          </div>
        </div>
      </div>

      <div className="container pt-12 border-t border-gray-800 flex justify-between text-xs font-bold text-gray-600">
        <p>&copy; 2026 ALPHA CORE GYM. ALL RIGHTS RESERVED.</p>
        <div className="flex gap-8">
           <a href="#">PRIVACY POLICY</a>
           <a href="#">TERMS OF SERVICE</a>
           <a href="#">ACCESSIBILITY</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
