import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';

const slides = [
  {
    image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=1920&q=80",
    title: "Acoustic Transcendence",
    subtitle: "AETHER PRO ANC COLLECTION",
    desc: "Discover hybrid noise cancellation and custom-tuned aerospace sound dynamics.",
    cta: "Explore Tech",
    link: "/shop?category=Aura Tech"
  },
  {
    image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=1920&q=80",
    title: "Obsidian Titanium",
    subtitle: "QUANTUM CHRONO COLLECTION",
    desc: "Japanese quartz precision meet scratch-proof sapphire craftsmanship.",
    cta: "Explore Jewelry",
    link: "/shop?category=Aura Tech"
  },
  {
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=1920&q=80",
    title: "Executive Voyage",
    subtitle: "VANGUARD ATELIER DUFFEL",
    desc: "Bespoke Italian top-grain leather designed for modern intercontinental travel.",
    cta: "Explore Couture",
    link: "/shop?category=Couture Atelier"
  }
];

export default function HeroSlider() {
  const navigate = useNavigate();
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev === slides.length - 1 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const nextSlide = () => setCurrent(prev => (prev === slides.length - 1 ? 0 : prev + 1));
  const prevSlide = () => setCurrent(prev => (prev === 0 ? slides.length - 1 : prev - 1));

  return (
    <div className="relative h-[80vh] min-h-[550px] w-full overflow-hidden bg-slate-950">
      
      {/* Slides Carousel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: "easeInOut" }}
          className="absolute inset-0 w-full h-full"
        >
          {/* Background image */}
          <div 
            className="absolute inset-0 w-full h-full bg-cover bg-center"
            style={{ backgroundImage: `url(${slides[current].image})` }}
          />
          {/* Gradients Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#030712]/95 via-[#030712]/60 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#030712] via-transparent to-transparent" />

          {/* Content Block */}
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="max-w-xl md:max-w-2xl space-y-6">
                
                {/* Mini Title */}
                <motion.span
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  className="inline-block text-[10px] sm:text-xs font-bold uppercase tracking-[0.3em] text-royal-500 font-heading"
                >
                  {slides[current].subtitle}
                </motion.span>
                
                {/* Main Heading */}
                <motion.h1
                  initial={{ opacity: 0, y: 25 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  className="text-4xl sm:text-5xl lg:text-7xl font-heading font-extrabold text-white leading-tight tracking-tight"
                >
                  {slides[current].title}
                </motion.h1>
                
                {/* Description */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-sm sm:text-base text-slate-300 font-body leading-relaxed max-w-lg"
                >
                  {slides[current].desc}
                </motion.p>

                {/* Call to Action Button */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="pt-4"
                >
                  <button
                    onClick={() => navigate(slides[current].link)}
                    className="group inline-flex items-center space-x-2 px-6 sm:px-8 py-3.5 sm:py-4 rounded-full bg-gradient-to-r from-royal-500 to-purple-600 hover:from-royal-600 hover:to-purple-700 text-white font-heading font-bold text-xs uppercase tracking-widest shadow-premium hover:scale-105 active:scale-95 transition-all"
                  >
                    <span>{slides[current].cta}</span>
                    <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform" />
                  </button>
                </motion.div>

              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Nav Controls */}
      <button 
        onClick={prevSlide}
        className="absolute left-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/15 text-white/70 hover:text-white transition-colors z-30"
        aria-label="Previous Slide"
      >
        <ChevronLeft size={20} />
      </button>
      <button 
        onClick={nextSlide}
        className="absolute right-4 top-1/2 -translate-y-1/2 p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/15 text-white/70 hover:text-white transition-colors z-30"
        aria-label="Next Slide"
      >
        <ChevronRight size={20} />
      </button>

      {/* Page Indicators */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2.5 z-30">
        {slides.map((_, idx) => (
          <button
            key={idx}
            onClick={() => setCurrent(idx)}
            className={`h-1.5 rounded-full transition-all duration-300 ${idx === current ? 'w-8 bg-royal-500' : 'w-2 bg-white/40 hover:bg-white/60'}`}
            aria-label={`Slide ${idx + 1}`}
          />
        ))}
      </div>

    </div>
  );
}
