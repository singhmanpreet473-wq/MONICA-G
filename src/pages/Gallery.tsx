import React from 'react';
import { motion } from 'motion/react';

const images = [
  { url: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=2070&auto=format&fit=crop", title: "Authentic Idli" },
  { url: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=2070&auto=format&fit=crop", title: "Crispy Masala Dosa" },
  { url: "https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?q=80&w=1974&auto=format&fit=crop", title: "Traditional Sambar" },
  { url: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2070&auto=format&fit=crop", title: "Healthy Breakfast" },
  { url: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1974&auto=format&fit=crop", title: "Filter Coffee" },
  { url: "https://images.unsplash.com/photo-1630383249896-424e482df921?q=80&w=1974&auto=format&fit=crop", title: "Live Cooking" },
  { url: "https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=2070&auto=format&fit=crop", title: "Our Ambience" },
  { url: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1974&auto=format&fit=crop", title: "Hygienic Kitchen" },
];

export const GalleryPage = () => {
  return (
    <div className="bg-brand-cream min-h-screen py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-serif italic text-brand-olive mb-4">Visual Selling</h1>
          <p className="text-stone-500 uppercase tracking-widest text-sm font-bold">Food, Ambience & Hygiene</p>
        </div>

        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
          {images.map((img, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative group overflow-hidden rounded-[32px] shadow-sm"
            >
              <img 
                src={img.url} 
                alt={img.title} 
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-8">
                <p className="text-white font-serif italic text-xl">{img.title}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};
