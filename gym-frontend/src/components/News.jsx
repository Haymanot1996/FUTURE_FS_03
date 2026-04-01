import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const News = () => {
  const [articles, setArticles] = useState([]);

  useEffect(() => {
    fetch('/api/news')
      .then(res => res.json())
      .then(data => setArticles(data))
      .catch(err => console.error('Error fetching news:', err));
  }, []);

  return (
    <section id="news" className="bg-[#f0f0f0] text-[#121212] py-20">
      <div className="container flex justify-between items-end mb-16">
        <h2 className="text-8xl font-bold leading-none">EXPLORE OUR LATEST NEWS</h2>
        <button className="btn-outline border-black text-black hover:bg-black hover:text-white mb-2">SEE MORE ARTICLES</button>
      </div>

      <div className="container grid md:grid-cols-3 gap-8">
        {articles.map((article, i) => (
          <motion.div 
            key={article.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            className="group cursor-pointer"
          >
            <div className="overflow-hidden mb-6 aspect-video">
              <img 
                src={article.image} 
                alt={article.title} 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </div>
            
            <div className="flex items-center gap-4 text-xs font-bold text-gray-500 mb-4 tracking-widest">
              <span>{article.date}</span>
              <div className="flex gap-2">
                {article.tags.map(tag => (
                  <span key={tag} className="border border-gray-300 px-2 py-1 rounded-full group-hover:border-[var(--accent-color)] group-hover:text-black transition-colors">#{tag}</span>
                ))}
              </div>
            </div>

            <h3 className="text-3xl font-bold leading-tight group-hover:underline decoration-[var(--accent-color)] decoration-4 underline-offset-8">
              {article.title}
            </h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default News;
