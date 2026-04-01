import React from 'react';
import { motion } from 'framer-motion';

const Testimonials = () => {
  const reviews = [
    {
      id: 1,
      name: "Marcus T.",
      role: "Professional Athlete",
      content: "The equipment strictly adheres to my performance demands. Training here isn't just a workout; it's a completely optimized competitive advantage. Their free-weight armory is elite.",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1000&auto=format&fit=crop",
      rating: 5
    },
    {
      id: 2,
      name: "Sarah Jenkins",
      role: "Group Fitness Enthusiast",
      content: "I started in the kettlebell and HIIT groups. The community here pushes you perfectly without losing that welcoming feeling. I couldn't imagine hitting my goals anywhere else.",
      image: "https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=1000&auto=format&fit=crop",
      rating: 5
    },
    {
      id: 3,
      name: "David Chen",
      role: "Personal Training Client",
      content: "Alpha Core changed my entire approach to wellness. The coaches are elite, checking everything from form to nutrition. It's the highest-end fitness experience I've ever had.",
      image: "https://images.unsplash.com/photo-1597452485669-2c7bb5fef90d?q=80&w=1000&auto=format&fit=crop",
      rating: 5
    }
  ];

  return (
    <section className="bg-black py-24 relative overflow-hidden" id="testimonials">
      <div className="container relative z-10 px-6 max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-7xl md:text-[9rem] font-black uppercase tracking-tighter text-white leading-none mb-12"
            style={{ fontFamily: 'var(--header-font)' }}
          >
            Client Testimonials
          </motion.h2>
        </div>

        {/* Testimonial Cards */}
        <div className="grid md:grid-cols-3 gap-10">
          {reviews.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.7 }}
              className="flex flex-col bg-[#0f0f0f] border border-[#222] overflow-hidden rounded-lg group"
            >
              {/* Profile Image Area */}
              <div className="h-[350px] relative overflow-hidden">
                <img 
                  src={review.image} 
                  alt={review.name} 
                  className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 transition-all duration-700"
                />
              </div>

              {/* Content Area */}
              <div className="p-8 flex flex-col flex-grow">
                {/* 5 Stars Indicator */}
                <div className="flex gap-1 mb-4 text-[var(--accent-color)] text-sm">
                  {[...Array(review.rating)].map((_, index) => (
                    <span key={index}>★</span>
                  ))}
                </div>

                {/* Quote Icon Styled as in screenshot */}
                <div className="text-white text-3xl font-serif mb-2 leading-none opacity-80" style={{ fontFamily: 'monospace' }}>
                   ""
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-300 text-sm md:text-base leading-relaxed mb-8 flex-grow font-medium">
                  "{review.content}"
                </p>

                {/* Footer Info */}
                <div className="mt-auto border-t border-[#222] pt-6">
                  <h4 className="text-white font-bold text-lg uppercase tracking-wide leading-tight">{review.name}</h4>
                  <p className="text-gray-500 text-xs font-bold uppercase tracking-widest mt-1">{review.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default Testimonials;
