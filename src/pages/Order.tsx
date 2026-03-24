import React from 'react';
import { motion } from 'motion/react';
import { ShoppingBag, ExternalLink, Phone, MessageSquare } from 'lucide-react';

export const OrderPage = () => {
  return (
    <div className="bg-brand-cream min-h-screen py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-serif italic text-brand-olive mb-4">Order Online</h1>
          <p className="text-stone-500 uppercase tracking-widest text-sm font-bold">Get Karnataka Flavours Delivered</p>
        </div>

        <div className="bg-brand-terracotta text-white p-8 rounded-[40px] mb-12 flex flex-col md:flex-row items-center justify-between gap-6 shadow-xl overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full translate-x-1/2 -translate-y-1/2" />
          <div className="relative z-10">
            <h2 className="text-3xl font-serif italic mb-2">Special Offer!</h2>
            <p className="text-brand-cream/80">Flat 10% OFF on Direct WhatsApp Orders</p>
          </div>
          <a 
            href="https://wa.me/919876543210" 
            className="bg-white text-brand-terracotta px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-brand-cream transition-all relative z-10"
          >
            <MessageSquare size={20} /> Order on WhatsApp
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div 
            whileHover={{ y: -5 }}
            className="card-organic p-10 text-center flex flex-col items-center"
          >
            <div className="w-20 h-20 bg-orange-100 rounded-full flex items-center justify-center mb-6">
              <ShoppingBag className="text-orange-600" size={32} />
            </div>
            <h3 className="text-2xl font-serif font-bold mb-4">Swiggy</h3>
            <p className="text-stone-500 text-sm mb-8 leading-relaxed">
              Fast delivery from our kitchen to your doorstep via Swiggy.
            </p>
            <a 
              href="https://swiggy.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full bg-orange-600 text-white py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-orange-700 transition-all"
            >
              Order on Swiggy <ExternalLink size={18} />
            </a>
          </motion.div>

          <motion.div 
            whileHover={{ y: -5 }}
            className="card-organic p-10 text-center flex flex-col items-center"
          >
            <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-6">
              <ShoppingBag className="text-red-600" size={32} />
            </div>
            <h3 className="text-2xl font-serif font-bold mb-4">Zomato</h3>
            <p className="text-stone-500 text-sm mb-8 leading-relaxed">
              Find us on Zomato for exclusive deals and quick delivery.
            </p>
            <a 
              href="https://zomato.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full bg-red-600 text-white py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-red-700 transition-all"
            >
              Order on Zomato <ExternalLink size={18} />
            </a>
          </motion.div>
        </div>

        <div className="mt-16 text-center">
          <p className="text-stone-400 font-serif italic mb-4">Prefer to call us?</p>
          <a href="tel:+919876543210" className="text-2xl font-serif font-bold text-brand-olive hover:text-brand-terracotta transition-colors flex items-center justify-center gap-2">
            <Phone size={24} /> +91 98765 43210
          </a>
        </div>
      </div>
    </div>
  );
};
