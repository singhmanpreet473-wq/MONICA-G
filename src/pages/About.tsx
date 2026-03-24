import React from 'react';
import { motion } from 'motion/react';
import { Heart, Users, ShieldCheck } from 'lucide-react';

export const AboutPage = () => {
  return (
    <div className="bg-brand-cream min-h-screen py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h1 className="text-6xl font-serif italic text-brand-olive mb-8">Our Story</h1>
            <p className="text-xl text-stone-700 font-serif italic leading-relaxed mb-6">
              "Where Every Bite Tastes Like Karnataka."
            </p>
            <p className="text-stone-600 leading-relaxed mb-8">
              Founded with a passion for authentic flavours, Karnataka Kitchen brings the rich culinary heritage of South India to the heart of Bistupur. Our journey started with a simple goal: to serve the most authentic, crispy dosas and fluffy idlis using traditional family recipes.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="flex gap-4">
                <Heart className="text-brand-terracotta shrink-0" />
                <div>
                  <h4 className="font-bold mb-1">Authentic Taste</h4>
                  <p className="text-xs text-stone-500">Original Karnataka recipes and spices.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <ShieldCheck className="text-brand-olive shrink-0" />
                <div>
                  <h4 className="font-bold mb-1">Hygiene First</h4>
                  <p className="text-xs text-stone-500">Clean kitchen and fresh ingredients daily.</p>
                </div>
              </div>
            </div>
          </motion.div>
          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=1974&auto=format&fit=crop" 
              className="rounded-[80px] shadow-2xl rotate-2" 
              alt="Our Kitchen"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -bottom-10 -right-10 bg-brand-olive text-white p-10 rounded-[40px] shadow-xl">
              <p className="text-4xl font-serif italic mb-2">500+</p>
              <p className="text-xs uppercase tracking-widest font-bold">Happy Customers Daily</p>
            </div>
          </div>
        </div>

        <div className="text-center bg-white p-20 rounded-[60px] shadow-sm border border-stone-100">
          <h2 className="text-4xl font-serif italic text-brand-olive mb-12">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <div className="w-16 h-16 bg-brand-cream rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="text-brand-terracotta" />
              </div>
              <h4 className="text-xl font-serif font-bold mb-4">Community</h4>
              <p className="text-stone-500 text-sm leading-relaxed">Building a space where families and professionals feel at home.</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-brand-cream rounded-full flex items-center justify-center mx-auto mb-6">
                <Heart className="text-brand-olive" />
              </div>
              <h4 className="text-xl font-serif font-bold mb-4">Quality</h4>
              <p className="text-stone-500 text-sm leading-relaxed">Using only the finest ingredients and fresh batter every single day.</p>
            </div>
            <div>
              <div className="w-16 h-16 bg-brand-cream rounded-full flex items-center justify-center mx-auto mb-6">
                <ShieldCheck className="text-brand-gold" />
              </div>
              <h4 className="text-xl font-serif font-bold mb-4">Consistency</h4>
              <p className="text-stone-500 text-sm leading-relaxed">Ensuring that every dosa is as crispy as the first one we ever made.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
