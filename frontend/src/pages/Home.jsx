import React, { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight, ShieldCheck, Truck, RefreshCw, Star } from 'lucide-react';
import { fetchProducts } from '../store/productSlice.js';
import HeroSlider from '../components/HeroSlider.jsx';
import ProductCard from '../components/ProductCard.jsx';
import Loader from '../components/Loader.jsx';

export default function Home({ onWishlistToggle, wishlistItems = [] }) {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { items: products, loading } = useSelector(state => state.products);

  // Flash Sale Timer State (rolling countdown)
  const [timeLeft, setTimeLeft] = useState({ hours: 14, minutes: 24, seconds: 58 });

  useEffect(() => {
    dispatch(fetchProducts({ limit: 4, sort: 'rating' }));
  }, [dispatch]);

  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) {
          return { ...prev, seconds: prev.seconds - 1 };
        } else if (prev.minutes > 0) {
          return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        } else if (prev.hours > 0) {
          return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        } else {
          return { hours: 24, minutes: 0, seconds: 0 }; // Loop
        }
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatNum = (n) => String(n).padStart(2, '0');

  // Testimonials list
  const testimonials = [
    { name: "Juliana Thorne", role: "Creative Director", quote: "AURA products redefine daily luxury. The Vanguard duffel feels bespoke and the audio resolution of their headphones is simply spectacular.", rating: 5 },
    { name: "Edward Sterling", role: "Venture Partner", quote: "Elite client support. When I needed to modify my shipping address, their concierge service handled it in seconds. Exceptional design.", rating: 5 }
  ];

  return (
    <div className="space-y-20 pb-20">
      
      {/* 1. Full Screen Hero Banner */}
      <HeroSlider />

      {/* 2. Selling Point / USP Banner */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 py-8 px-6 rounded-3xl bg-white dark:bg-slate-900/20 border border-slate-100 dark:border-slate-800/40 shadow-premium">
          <div className="flex items-start space-x-4">
            <div className="p-3 bg-royal-500/10 text-royal-500 rounded-2xl"><Truck size={22} /></div>
            <div>
              <h3 className="font-heading font-bold text-sm">Complimentary Delivery</h3>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Enjoy complimentary premium courier delivery on orders above $250.</p>
            </div>
          </div>
          <div className="flex items-start space-x-4 border-t md:border-t-0 md:border-x border-slate-100 dark:border-slate-800/60 pt-6 md:pt-0 md:px-6">
            <div className="p-3 bg-purple-500/10 text-purple-500 rounded-2xl"><ShieldCheck size={22} /></div>
            <div>
              <h3 className="font-heading font-bold text-sm">Secured Encryption</h3>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">All transactions are processed through high-security Stripe and Razorpay integrations.</p>
            </div>
          </div>
          <div className="flex items-start space-x-4 border-t md:border-t-0 pt-6 md:pt-0">
            <div className="p-3 bg-accent-orange/10 text-accent-orange rounded-2xl"><RefreshCw size={22} /></div>
            <div>
              <h3 className="font-heading font-bold text-sm">Exquisite Returns</h3>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">Hassle-free luxury returns policy inside 30 calendar days.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Luxury Featured Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-lg mx-auto space-y-3">
          <span className="text-[10px] font-bold tracking-[0.25em] text-royal-500 uppercase">Curated Portfolios</span>
          <h2 className="text-3xl font-heading font-extrabold tracking-tight">Shop By Category</h2>
          <p className="text-xs text-slate-400 dark:text-slate-500 font-body">Immerse yourself in our premium selections of technology, designer bags, and living room interior furniture.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Aura Tech", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800", count: "4 Items", link: "/shop?category=Aura Tech" },
            { name: "Couture Atelier", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800", count: "3 Items", link: "/shop?category=Couture Atelier" },
            { name: "Living Spaces", image: "https://images.unsplash.com/photo-1505797149-43b0069ec26b?w=800", count: "3 Items", link: "/shop?category=Living Spaces" }
          ].map((cat, idx) => (
            <Link 
              key={idx} 
              to={cat.link}
              className="group relative h-80 rounded-3xl overflow-hidden shadow-premium block hover:scale-[1.01] transition-transform duration-500"
            >
              <div className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" style={{ backgroundImage: `url(${cat.image})` }} />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent" />
              <div className="absolute bottom-6 left-6 space-y-1.5 text-white">
                <span className="text-[9px] font-bold tracking-widest text-royal-400 uppercase">{cat.count}</span>
                <h3 className="text-xl font-heading font-extrabold">{cat.name}</h3>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 4. Flash Sale Banner with Countdown */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-3xl overflow-hidden bg-slate-900 border border-slate-800 flex flex-col lg:flex-row items-center justify-between p-8 lg:p-12 gap-8 shadow-2xl">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-royal-500/10 pointer-events-none" />
          <div className="space-y-4 max-w-lg relative z-10">
            <span className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full text-[9px] font-bold bg-amber-500/15 text-amber-500 border border-amber-500/25 uppercase tracking-wider">
              <Sparkles size={10} /> <span>LIMITED OPPORTUNITY</span>
            </span>
            <h2 className="text-2xl sm:text-4xl font-heading font-black text-white leading-tight">Elite Flash Collection. Get 20% Off Aura Earwear.</h2>
            <p className="text-xs text-slate-400 font-body">For the next few hours, acquire our flagship noise-cancelling headphones at priority discounted rates.</p>
          </div>

          {/* Countdown Blocks */}
          <div className="flex items-center space-x-4 relative z-10 bg-white/5 border border-white/10 p-5 rounded-2xl backdrop-blur-xl">
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-heading font-black text-white">{formatNum(timeLeft.hours)}</div>
              <div className="text-[9px] uppercase tracking-widest text-slate-500 font-bold mt-1">Hours</div>
            </div>
            <span className="text-xl font-bold text-slate-600">:</span>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-heading font-black text-white">{formatNum(timeLeft.minutes)}</div>
              <div className="text-[9px] uppercase tracking-widest text-slate-500 font-bold mt-1">Mins</div>
            </div>
            <span className="text-xl font-bold text-slate-600">:</span>
            <div className="text-center">
              <div className="text-2xl sm:text-3xl font-heading font-black text-white text-royal-400">{formatNum(timeLeft.seconds)}</div>
              <div className="text-[9px] uppercase tracking-widest text-slate-500 font-bold mt-1">Secs</div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Trending / Best Sellers Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col sm:flex-row items-baseline sm:items-center justify-between gap-4">
          <div className="space-y-2">
            <span className="text-[10px] font-bold tracking-[0.25em] text-royal-500 uppercase">Highly Coveted</span>
            <h2 className="text-3xl font-heading font-extrabold tracking-tight">Trending Releases</h2>
          </div>
          <Link to="/shop" className="group text-xs font-bold tracking-widest uppercase text-royal-500 hover:text-royal-600 flex items-center space-x-1.5">
            <span>View Full Catalog</span>
            <ArrowRight size={14} className="group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {loading ? (
          <Loader />
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {products.slice(0, 4).map((product) => (
              <ProductCard
                key={product._id}
                product={product}
                isWishlist={wishlistItems.some(item => item._id === product._id)}
                onWishlistToggle={onWishlistToggle}
              />
            ))}
          </div>
        )}
      </section>

      {/* 6. Client Testimonials Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="py-16 px-6 sm:px-12 rounded-3xl bg-slate-900 text-white border border-slate-800 relative overflow-hidden">
          <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1547949003-9792a18a2601?w=800')` }} />
          
          <div className="relative z-10 max-w-3xl mx-auto text-center space-y-8">
            <span className="text-[10px] font-bold tracking-[0.3em] text-royal-400 uppercase">THE MAISON CIRCLE</span>
            <h2 className="text-2xl sm:text-3xl font-heading font-extrabold">What Our Collectors Say</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left">
              {testimonials.map((t, idx) => (
                <div key={idx} className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md space-y-4">
                  <div className="flex space-x-1 text-amber-500">
                    {[...Array(t.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed font-body italic">"{t.quote}"</p>
                  <div>
                    <h4 className="text-xs font-bold font-heading text-white">{t.name}</h4>
                    <span className="text-[9px] text-slate-500">{t.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 7. Brand Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
        <span className="text-[9px] font-bold tracking-widest text-slate-400 uppercase">GLOBAL REPRESENTATION</span>
        <div className="flex flex-wrap items-center justify-center gap-12 sm:gap-20 opacity-30 dark:opacity-40">
          {["APPLE", "SAMSUNG", "NIKE", "ADIDAS", "ZARA", "SHOPIFY"].map((brand, idx) => (
            <span key={idx} className="font-heading font-black text-base sm:text-xl tracking-[0.25em]">{brand}</span>
          ))}
        </div>
      </section>

    </div>
  );
}
