import React from 'react';
import { motion } from 'framer-motion';

const Location = () => {
  // Summit, Addis Ababa, Ethiopia approximates
  const mapUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15762.678431874744!2d38.877028!3d9.002222!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b901a5e12a45d%3A0x6bba843336798c76!2sSummit%2C%20Addis%20Ababa!5e0!3m2!1sen!2set!4v1711800000000!5m2!1sen!2set";

  return (
    <section id="location" className="bg-[#121212] py-20">
      <div className="container">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <motion.div
             initial={{ opacity: 0, x: -50 }}
             whileInView={{ opacity: 1, x: 0 }}
             viewport={{ once: true }}
          >
            <h4 className="text-[var(--accent-color)] font-bold tracking-widest mb-4">FIND US</h4>
            <h2 className="text-8xl font-bold mb-8 leading-none text-white">ADDIS ABABA <br/> ALPHA CORE</h2>
            <div className="space-y-6 text-gray-400">
               <div className="flex gap-4 items-start">
                  <div className="text-2xl text-[var(--accent-color)] mt-1 font-bold">📍</div>
                  <div>
                    <p className="text-white font-bold text-xl uppercase">Location</p>
                    <p>Around Summit, Addis Ababa, Ethiopia</p>
                    <p>Vanguard Tower, 4th Floor</p>
                  </div>
               </div>
               <div className="flex gap-4 items-start">
                  <div className="text-2xl text-[var(--accent-color)] mt-1 font-bold">🕒</div>
                  <div>
                    <p className="text-white font-bold text-xl uppercase">Hours</p>
                    <p>Mon - Fri: 5:00 AM - 11:00 PM</p>
                    <p>Sat - Sun: 6:00 AM - 9:00 PM</p>
                  </div>
               </div>
               <div className="flex gap-4 items-start">
                  <div className="text-2xl text-[var(--accent-color)] mt-1 font-bold">📞</div>
                  <div>
                    <p className="text-white font-bold text-xl uppercase">Contact</p>
                    <p>+251 911 00 00 00</p>
                    <p>info@alphacore-ethiopia.com</p>
                  </div>
               </div>
            </div>
          </motion.div>

          <motion.div 
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             className="h-[600px] w-full rounded-3xl overflow-hidden border-4 border-[#333] shadow-2xl"
          >
            <iframe 
               src={mapUrl}
               className="w-full h-full border-0 grayscale invert contrast-125 brightness-75"
               allowFullScreen="" 
               loading="lazy" 
               referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Location;
