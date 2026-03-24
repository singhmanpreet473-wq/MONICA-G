import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, MapPin, Coffee } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Menu', path: '/menu' },
    { name: 'Order Online', path: '/order' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-6 py-4",
      scrolled ? "bg-brand-cream/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent"
    )}>
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-brand-olive rounded-full flex items-center justify-center text-white group-hover:rotate-12 transition-transform">
            <Coffee size={24} />
          </div>
          <span className="font-serif text-2xl font-bold tracking-tight text-brand-olive">
            Karnataka Kitchen
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "text-sm font-medium uppercase tracking-widest transition-colors hover:text-brand-terracotta",
                location.pathname === link.path ? "text-brand-terracotta border-b border-brand-terracotta" : "text-stone-600"
              )}
            >
              {link.name}
            </Link>
          ))}
          <Link
            to="/order"
            className="bg-brand-olive text-white px-6 py-2 rounded-full text-sm font-semibold hover:bg-brand-terracotta transition-colors shadow-md"
          >
            Order Now
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-brand-olive" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 right-0 bg-brand-cream border-t border-stone-100 shadow-xl p-6 md:hidden"
          >
            <div className="flex flex-col gap-4">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "text-lg font-serif italic",
                    location.pathname === link.path ? "text-brand-terracotta" : "text-stone-700"
                  )}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/order"
                onClick={() => setIsOpen(false)}
                className="bg-brand-olive text-white text-center py-3 rounded-full font-bold mt-2"
              >
                Order Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => {
  return (
    <footer className="bg-stone-900 text-stone-300 py-16 px-6">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="col-span-1 md:col-span-2">
          <h3 className="font-serif text-3xl text-white mb-6 italic">Karnataka Kitchen</h3>
          <p className="text-stone-400 max-w-md leading-relaxed mb-8">
            Bringing the authentic soul of Karnataka to Jamshedpur. Every bite is a journey through the traditional kitchens of the South.
          </p>
          <div className="flex gap-4">
            <a href="#" className="w-10 h-10 rounded-full border border-stone-700 flex items-center justify-center hover:bg-brand-olive hover:border-brand-olive transition-all">
              <span className="sr-only">Facebook</span>
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M18.77,7.46H14.5v-1.9c0-.9.6-1.1,1-1.1h3V.5h-4.33C10.24.5,9.5,3.44,9.5,5.32v2.14h-3v4h3v12h5v-12h3.85l.42-4Z"/></svg>
            </a>
            <a href="#" className="w-10 h-10 rounded-full border border-stone-700 flex items-center justify-center hover:bg-brand-olive hover:border-brand-olive transition-all">
              <span className="sr-only">Instagram</span>
              <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12,2.16c3.2,0,3.58.01,4.85.07,3.25.15,4.77,1.69,4.92,4.92.06,1.27.07,1.65.07,4.85s-.01,3.58-.07,4.85c-.15,3.23-1.66,4.77-4.92,4.92-1.27.06-1.64.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.64-.07-4.85s.01-3.58.07-4.85c.15-3.25,1.69-4.77,4.92-4.92,1.27-.06,1.65-.07,4.85-.07m0-2.16C8.74,0,8.33.01,7.05.07c-4.27.2-6.78,2.71-6.98,6.98C0,8.33,0,8.74,0,12s.01,3.67.07,4.95c.2,4.27,2.71,6.78,6.98,6.98,1.28.06,1.69.07,4.95.07s3.67-.01,4.95-.07c4.27-.2,6.78-2.71,6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.27-2.71-6.78-6.98-6.98-1.28-.06-1.69-.07-4.95-.07H12Z"/><path d="M12,5.84c-3.4,0-6.16,2.76-6.16,6.16s2.76,6.16,6.16,6.16,6.16-2.76,6.16-6.16-2.76-6.16-6.16-6.16m0,10.16c-2.21,0-4-1.79-4-4s1.79-4,4-4,4,1.79,4,4-1.79,4-4,4"/><path d="M18.41,4.15c-.8,0-1.44.64-1.44,1.44s.64,1.44,1.44,1.44,1.44-.64,1.44-1.44-.64-1.44-1.44-1.44"/></svg>
            </a>
          </div>
        </div>
        
        <div>
          <h4 className="font-serif text-xl text-white mb-6">Quick Links</h4>
          <ul className="space-y-3 text-sm">
            <li><Link to="/menu" className="hover:text-brand-olive transition-colors">Our Menu</Link></li>
            <li><Link to="/order" className="hover:text-brand-olive transition-colors">Order Online</Link></li>
            <li><Link to="/gallery" className="hover:text-brand-olive transition-colors">Gallery</Link></li>
            <li><Link to="/contact" className="hover:text-brand-olive transition-colors">Location</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-serif text-xl text-white mb-6">Contact Us</h4>
          <ul className="space-y-4 text-sm">
            <li className="flex gap-3">
              <MapPin size={18} className="text-brand-olive shrink-0" />
              <span>Bistupur Main Area, Jamshedpur, Jharkhand</span>
            </li>
            <li className="flex gap-3">
              <Phone size={18} className="text-brand-olive shrink-0" />
              <span>+91 98765 43210</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-stone-800 text-center text-xs text-stone-500 uppercase tracking-widest">
        © {new Date().getFullYear()} Karnataka Kitchen. All Rights Reserved.
      </div>
    </footer>
  );
};

export const Layout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow pt-20">
        {children}
      </main>
      <Footer />
      
      {/* Sticky Mobile CTA */}
      <div className="md:hidden fixed bottom-6 left-6 right-6 z-40">
        <Link 
          to="/order"
          className="bg-brand-olive text-white w-full py-4 rounded-full font-bold shadow-2xl flex items-center justify-center gap-2"
        >
          <Coffee size={20} />
          ORDER NOW
        </Link>
      </div>
    </div>
  );
};
