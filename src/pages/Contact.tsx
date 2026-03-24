import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

export const ContactPage = () => {
  return (
    <div className="bg-brand-cream min-h-screen py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-6xl font-serif italic text-brand-olive mb-4">Contact Us</h1>
          <p className="text-stone-500 uppercase tracking-widest text-sm font-bold">We'd Love to Hear From You</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="card-organic p-12"
          >
            <h2 className="text-3xl font-serif font-bold mb-8">Send a Message</h2>
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-stone-400 mb-2">Name</label>
                  <input type="text" className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-olive transition-colors" placeholder="Your Name" />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-widest text-stone-400 mb-2">Email</label>
                  <input type="email" className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-olive transition-colors" placeholder="Your Email" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-stone-400 mb-2">Subject</label>
                <select className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-olive transition-colors">
                  <option>General Inquiry</option>
                  <option>Catering / Events</option>
                  <option>Franchise Inquiry</option>
                  <option>Feedback</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold uppercase tracking-widest text-stone-400 mb-2">Message</label>
                <textarea rows={4} className="w-full bg-stone-50 border border-stone-100 rounded-2xl px-6 py-4 focus:outline-none focus:border-brand-olive transition-colors" placeholder="How can we help?"></textarea>
              </div>
              <button className="bg-brand-olive text-white w-full py-4 rounded-full font-bold flex items-center justify-center gap-2 hover:bg-brand-terracotta transition-all shadow-lg">
                <Send size={18} /> Send Message
              </button>
            </form>
          </motion.div>

          <div className="space-y-8">
            <div className="card-organic p-10 flex gap-6 items-start">
              <div className="w-12 h-12 bg-brand-cream rounded-2xl flex items-center justify-center shrink-0">
                <MapPin className="text-brand-terracotta" />
              </div>
              <div>
                <h4 className="text-xl font-serif font-bold mb-2">Our Location</h4>
                <p className="text-stone-500 text-sm leading-relaxed">123 Main Road, Bistupur Area, Jamshedpur, Jharkhand 831001</p>
              </div>
            </div>

            <div className="card-organic p-10 flex gap-6 items-start">
              <div className="w-12 h-12 bg-brand-cream rounded-2xl flex items-center justify-center shrink-0">
                <Phone className="text-brand-olive" />
              </div>
              <div>
                <h4 className="text-xl font-serif font-bold mb-2">Call Us</h4>
                <p className="text-stone-500 text-sm leading-relaxed">+91 98765 43210</p>
              </div>
            </div>

            <div className="card-organic p-10 flex gap-6 items-start">
              <div className="w-12 h-12 bg-brand-cream rounded-2xl flex items-center justify-center shrink-0">
                <Mail className="text-brand-gold" />
              </div>
              <div>
                <h4 className="text-xl font-serif font-bold mb-2">Email Us</h4>
                <p className="text-stone-500 text-sm leading-relaxed">hello@karnatakakitchen.com</p>
              </div>
            </div>

            <div className="card-organic p-10 flex gap-6 items-start">
              <div className="w-12 h-12 bg-brand-cream rounded-2xl flex items-center justify-center shrink-0">
                <Clock className="text-stone-400" />
              </div>
              <div>
                <h4 className="text-xl font-serif font-bold mb-2">Opening Hours</h4>
                <p className="text-stone-500 text-sm leading-relaxed">Mon — Sun: 7:00 AM — 10:30 PM</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
