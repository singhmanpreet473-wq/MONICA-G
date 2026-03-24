import React from 'react';
import { motion } from 'motion/react';
import { Coffee, Flame, Droplets, Leaf } from 'lucide-react';

const categories = [
  {
    name: "Dosa Varieties",
    items: [
      { name: "Masala Dosa", price: "₹120", desc: "Classic potato filling", icons: [<Leaf size={14} className="text-green-600" />] },
      { name: "Rava Dosa", price: "₹140", desc: "Crispy semolina crepe", icons: [<Flame size={14} className="text-orange-500" />] },
      { name: "Onion Uttapam", price: "₹130", desc: "Thick pancake with onions", icons: [] },
      { name: "Mysore Masala Dosa", price: "₹150", desc: "Spicy red chutney base", icons: [<Flame size={14} className="text-red-600" />] },
      { name: "Set Dosa", price: "₹110", desc: "Soft spongy dosas (3 pcs)", icons: [] },
    ]
  },
  {
    name: "Idli & Vada",
    items: [
      { name: "Steamed Idli", price: "₹60", desc: "2 soft rice cakes", icons: [] },
      { name: "Medu Vada", price: "₹80", desc: "2 crispy lentil donuts", icons: [] },
      { name: "Idli-Vada Combo", price: "₹90", desc: "1 Idli + 1 Vada", icons: [<Coffee size={14} className="text-stone-400" />] },
      { name: "Sambar Idli", price: "₹100", desc: "Dipped in hot sambar", icons: [] },
    ]
  },
  {
    name: "Rice Items",
    items: [
      { name: "Bisi Bele Bath", price: "₹160", desc: "Spicy lentil rice mix", icons: [<Flame size={14} className="text-orange-500" />] },
      { name: "Lemon Rice", price: "₹120", desc: "Tangy tempered rice", icons: [] },
      { name: "Curd Rice", price: "₹100", desc: "Cooling yogurt rice", icons: [<Droplets size={14} className="text-blue-400" />] },
    ]
  },
  {
    name: "Beverages",
    items: [
      { name: "Filter Coffee", price: "₹45", desc: "Authentic Karnataka brew", icons: [<Coffee size={14} className="text-stone-600" />] },
      { name: "Masala Buttermilk", price: "₹50", desc: "Spiced refreshing drink", icons: [<Droplets size={14} className="text-blue-400" />] },
      { name: "Badam Milk", price: "₹70", desc: "Warm almond milk", icons: [] },
    ]
  }
];

export const MenuPage = () => {
  return (
    <div className="bg-brand-cream min-h-screen py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <h1 className="text-6xl font-serif italic text-brand-olive mb-4">Our Menu</h1>
          <p className="text-stone-500 uppercase tracking-widest text-sm font-bold">Traditional Karnataka Recipes</p>
        </div>

        <div className="space-y-20">
          {categories.map((cat, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-serif font-bold text-brand-terracotta mb-8 border-b border-brand-terracotta/20 pb-4">
                {cat.name}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
                {cat.items.map((item, i) => (
                  <div key={i} className="flex justify-between items-start group">
                    <div className="flex-grow">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-lg font-serif font-bold text-stone-900 group-hover:text-brand-olive transition-colors">
                          {item.name}
                        </h3>
                        <div className="flex gap-1">
                          {item.icons.map((icon, j) => <span key={j}>{icon}</span>)}
                        </div>
                      </div>
                      <p className="text-stone-500 text-sm italic">{item.desc}</p>
                    </div>
                    <span className="font-bold text-stone-900 ml-4">{item.price}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 p-12 card-organic text-center bg-brand-olive text-white">
          <h3 className="text-3xl font-serif italic mb-6">People also order</h3>
          <div className="flex flex-wrap justify-center gap-6">
            <div className="bg-white/10 px-6 py-3 rounded-full border border-white/20">
              Idli + Vada + Coffee
            </div>
            <div className="bg-white/10 px-6 py-3 rounded-full border border-white/20">
              Masala Dosa + Coffee
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
