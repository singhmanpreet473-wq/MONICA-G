import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Star, MapPin, Clock, ShieldCheck, Heart, Coffee } from 'lucide-react';
import { Link } from 'react-router-dom';

const Hero = () => {
  return (
    <section className="relative h-[90vh] flex items-center overflow-hidden px-6">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=2070&auto=format&fit=crop" 
          alt="South Indian Food" 
          className="w-full h-full object-cover opacity-20"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-brand-cream/50 via-brand-cream/80 to-brand-cream" />
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center z-10">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="inline-block bg-brand-olive/10 text-brand-olive px-4 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-6">
            Authentic Karnataka Taste
          </span>
          <h1 className="text-6xl md:text-8xl font-serif font-bold text-stone-900 leading-[0.9] mb-6">
            Authentic Karnataka <span className="italic text-brand-terracotta">Flavours</span> in Bistupur
          </h1>
          <p className="text-xl text-stone-600 font-serif italic mb-10 max-w-lg leading-relaxed">
            Crispy Dosas | Fluffy Idlis | Pure Filter Coffee | Traditional Taste. Experience the true soul of South India.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link 
              to="/menu" 
              className="bg-brand-olive text-white px-8 py-4 rounded-full font-bold flex items-center gap-2 hover:bg-brand-terracotta transition-all shadow-lg hover:-translate-y-1"
            >
              View Menu <ArrowRight size={20} />
            </Link>
            <Link 
              to="/order" 
              className="bg-white text-brand-olive border border-brand-olive px-8 py-4 rounded-full font-bold hover:bg-stone-50 transition-all shadow-md"
            >
              Order Online
            </Link>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative"
        >
          <div className="relative z-10 rounded-[100px] overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700">
            <img 
              src="https://images.unsplash.com/photo-1630383249896-424e482df921?q=80&w=1974&auto=format&fit=crop" 
              alt="Masala Dosa" 
              className="w-full aspect-[4/5] object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-[40px] shadow-xl z-20 max-w-[200px] -rotate-6">
            <div className="flex text-brand-gold mb-2">
              {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
            </div>
            <p className="text-sm font-serif italic text-stone-700">"The most authentic Masala Dosa I've had in Jamshedpur!"</p>
            <p className="text-xs font-bold mt-2 text-stone-400">— Rahul S.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

const SignatureDishes = () => {
  const dishes = [
    {
      name: "Masala Dosa",
      desc: "Golden crispy crepe filled with spiced potato mash, served with coconut chutney and sambar.",
      price: "₹120",
      tag: "Bestseller",
      img: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?q=80&w=2070&auto=format&fit=crop"
    },
    {
      name: "Idli-Vada Combo",
      desc: "Two fluffy steamed rice cakes and one crispy lentil donut, a perfect breakfast harmony.",
      price: "₹90",
      tag: "Must Try",
      img: "https://images.unsplash.com/photo-1589301760014-d929f3979dbc?q=80&w=2070&auto=format&fit=crop"
    },
    {
      name: "Filter Coffee",
      desc: "Traditional Karnataka style strong coffee brewed with chicory and frothy milk.",
      price: "₹45",
      tag: "Classic",
      img: "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=1974&auto=format&fit=crop"
    }
  ];

  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-serif italic text-brand-olive mb-4">Signature Dishes</h2>
          <p className="text-stone-500 uppercase tracking-[0.2em] text-sm font-bold">Mouth-Watering Hooks</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {dishes.map((dish, idx) => (
            <motion.div 
              key={idx}
              whileHover={{ y: -10 }}
              className="group"
            >
              <div className="relative overflow-hidden rounded-[40px] mb-6 aspect-[4/5]">
                <img 
                  src={dish.img} 
                  alt={dish.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-6 left-6 bg-brand-terracotta text-white text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full">
                  {dish.tag}
                </div>
              </div>
              <div className="flex justify-between items-start mb-2">
                <h3 className="text-2xl font-serif font-bold text-stone-900">{dish.name}</h3>
                <span className="text-brand-olive font-bold">{dish.price}</span>
              </div>
              <p className="text-stone-500 text-sm leading-relaxed italic">{dish.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const WhyChooseUs = () => {
  const features = [
    { icon: <Heart className="text-brand-terracotta" />, title: "Authentic Recipes", desc: "Straight from the heart of Karnataka's traditional kitchens." },
    { icon: <ShieldCheck className="text-brand-olive" />, title: "Fresh Batter Daily", desc: "We grind our batter every morning for that perfect fluffiness." },
    { icon: <Clock className="text-brand-gold" />, title: "Quick Service", desc: "Hot food served fast, perfect for busy urban professionals." }
  ];

  return (
    <section className="py-24 px-6 bg-brand-cream">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <div>
          <h2 className="text-5xl font-serif italic text-brand-olive mb-8">Why Every Bite Tastes Like Karnataka</h2>
          <div className="space-y-10">
            {features.map((f, i) => (
              <div key={i} className="flex gap-6">
                <div className="w-14 h-14 rounded-2xl bg-white shadow-sm flex items-center justify-center shrink-0">
                  {f.icon}
                </div>
                <div>
                  <h4 className="text-xl font-serif font-bold mb-2">{f.title}</h4>
                  <p className="text-stone-500 text-sm leading-relaxed">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <img src="https://images.unsplash.com/photo-1610192244261-3f33de3f55e4?q=80&w=1974&auto=format&fit=crop" className="pill-image mt-12" alt="Food 1" referrerPolicy="no-referrer" />
          <img src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=2070&auto=format&fit=crop" className="pill-image" alt="Food 2" referrerPolicy="no-referrer" />
        </div>
      </div>
    </section>
  );
};

const LocationSection = () => {
  return (
    <section className="py-24 px-6 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="card-organic p-12 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <span className="text-brand-terracotta font-bold text-xs tracking-widest uppercase mb-4 block">Visit Us</span>
            <h2 className="text-4xl font-serif font-bold mb-6">Find Us in the Heart of Bistupur</h2>
            <div className="space-y-6 mb-10">
              <div className="flex gap-4">
                <MapPin className="text-brand-olive shrink-0" />
                <p className="text-stone-600">123 Main Road, Bistupur Area,<br />Jamshedpur, Jharkhand 831001</p>
              </div>
              <div className="flex gap-4">
                <Clock className="text-brand-olive shrink-0" />
                <p className="text-stone-600">Open Daily: 7:00 AM — 10:30 PM</p>
              </div>
            </div>
            <a 
              href="https://maps.google.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-brand-olive text-white px-8 py-4 rounded-full font-bold hover:bg-brand-terracotta transition-all"
            >
              Get Directions <ArrowRight size={20} />
            </a>
          </div>
          <div className="h-[400px] rounded-[32px] overflow-hidden bg-stone-100 relative">
            {/* Placeholder for Google Map */}
            <div className="absolute inset-0 flex items-center justify-center text-stone-400 font-serif italic">
              <div className="text-center">
                <MapPin size={48} className="mx-auto mb-4 opacity-20" />
                Interactive Map Loading...
              </div>
            </div>
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3677.696294333654!2d86.1759!3d22.8001!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f5e3135d0b7e31%3A0x7d0b7e315d0b7e31!2sBistupur%2C%20Jamshedpur%2C%20Jharkhand!5e0!3m2!1sen!2sin!4v1625000000000!5m2!1sen!2sin" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen 
              loading="lazy"
              title="Google Map"
            ></iframe>
          </div>
        </div>
      </div>
    </section>
  );
};

const Reviews = () => {
  const reviews = [
    { name: "Ananya M.", text: "The Filter Coffee is exactly like what you get in Bangalore. Pure nostalgia!", rating: 5 },
    { name: "Vikram K.", text: "Best Rava Dosa in town. Super crispy and the coconut chutney is fresh.", rating: 5 },
    { name: "Priya S.", text: "Clean, hygienic, and very fast service. Perfect for a quick breakfast.", rating: 4 }
  ];

  return (
    <section className="py-24 px-6 bg-brand-cream overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-serif italic text-brand-olive mb-4">What Our Guests Say</h2>
          <div className="flex justify-center items-center gap-2 text-brand-gold">
            <Star fill="currentColor" size={20} />
            <span className="font-bold text-stone-900">4.8/5</span>
            <span className="text-stone-400 text-sm">(500+ Google Reviews)</span>
          </div>
        </div>

        <div className="flex gap-8 overflow-x-auto pb-8 snap-x no-scrollbar">
          {reviews.map((r, i) => (
            <div key={i} className="min-w-[300px] md:min-w-[400px] bg-white p-10 rounded-[40px] snap-center shadow-sm border border-stone-100">
              <div className="flex text-brand-gold mb-6">
                {[...Array(r.rating)].map((_, j) => <Star key={j} size={18} fill="currentColor" />)}
              </div>
              <p className="text-xl font-serif italic text-stone-700 leading-relaxed mb-6">"{r.text}"</p>
              <p className="font-bold text-brand-olive">— {r.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FinalCTA = () => {
  return (
    <section className="py-24 px-6 bg-brand-olive text-white text-center relative overflow-hidden">
      <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-brand-terracotta/20 rounded-full translate-x-1/3 translate-y-1/3 blur-3xl" />
      
      <div className="max-w-3xl mx-auto relative z-10">
        <h2 className="text-5xl md:text-7xl font-serif italic mb-8">Craving Authentic South Indian Food?</h2>
        <p className="text-xl text-brand-cream/80 mb-12 font-serif italic">
          Golden, crispy dosas made fresh on the tawa — just like in Karnataka.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <Link to="/order" className="bg-white text-brand-olive px-10 py-4 rounded-full font-bold hover:bg-brand-cream transition-all shadow-xl">
            Order on Swiggy
          </Link>
          <Link to="/order" className="bg-brand-terracotta text-white px-10 py-4 rounded-full font-bold hover:bg-brand-terracotta/90 transition-all shadow-xl">
            Order on Zomato
          </Link>
        </div>
      </div>
    </section>
  );
};

export const Home = () => {
  return (
    <>
      <Hero />
      <SignatureDishes />
      <WhyChooseUs />
      <LocationSection />
      <Reviews />
      <FinalCTA />
    </>
  );
};
