import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, ArrowRight, Instagram, Twitter, Youtube, Check } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      toast.success("Welcome to AURA Circle! Check your inbox for exclusive collections.", {
        icon: '👑',
        style: {
          background: '#0f172a',
          color: '#fff',
          borderRadius: '16px'
        }
      });
      setEmail('');
    }
  };

  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 pt-20 pb-8 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Core Sections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Signature */}
          <div className="md:col-span-1 space-y-4">
            <Link to="/" className="inline-block">
              <span className="font-heading font-extrabold text-2xl tracking-[0.2em] text-white">
                A U R A
              </span>
            </Link>
            <p className="text-xs leading-relaxed font-body text-slate-400">
              Pioneering high-end acoustic, horological, and couture craftsmanship for the modern lifestyle. Elegance is not standing out, but being remembered.
            </p>
            <div className="flex space-x-3.5 pt-2">
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-royal-500 hover:text-white transition-all"><Instagram size={14} /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-royal-500 hover:text-white transition-all"><Twitter size={14} /></a>
              <a href="#" className="p-2 bg-slate-800 rounded-full hover:bg-royal-500 hover:text-white transition-all"><Youtube size={14} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase font-bold tracking-wider text-slate-200">Catalog Collections</h4>
            <ul className="space-y-2.5 text-xs font-medium">
              <li><Link to="/shop" className="hover:text-white hover:underline transition-all">All Products</Link></li>
              <li><Link to="/shop?category=Aura Tech" className="hover:text-white hover:underline transition-all">Aura Tech Wearables</Link></li>
              <li><Link to="/shop?category=Couture Atelier" className="hover:text-white hover:underline transition-all">Couture Atelier Bags</Link></li>
              <li><Link to="/shop?category=Living Spaces" className="hover:text-white hover:underline transition-all">Minimalist Living</Link></li>
            </ul>
          </div>

          {/* Corporate Policies */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase font-bold tracking-wider text-slate-200">Customer Care</h4>
            <ul className="space-y-2.5 text-xs font-medium">
              <li><Link to="/contact" className="hover:text-white hover:underline transition-all">Contact Concierge</Link></li>
              <li><Link to="/about" className="hover:text-white hover:underline transition-all">About the Maison</Link></li>
              <li><Link to="/faqs" className="hover:text-white hover:underline transition-all">Frequently Asked Questions</Link></li>
              <li><Link to="/returns" className="hover:text-white hover:underline transition-all">Returns & Exchanges</Link></li>
            </ul>
          </div>

          {/* Newsletter Signup */}
          <div className="space-y-4">
            <h4 className="text-xs uppercase font-bold tracking-wider text-slate-200">Join the Circle</h4>
            <p className="text-xs leading-relaxed text-slate-400">
              Subscribe to unlock priority access to collections, invite-only sales, and design editorials.
            </p>

            <form onSubmit={handleSubscribe} className="relative flex items-center mt-2">
              <input
                type="email"
                placeholder="Enter your email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={subscribed}
                className="w-full pl-3.5 pr-12 py-3 text-xs bg-slate-800 text-slate-200 border border-slate-700/60 rounded-xl focus:outline-none focus:ring-1 focus:ring-royal-500 focus:border-royal-500 disabled:opacity-50"
              />
              <button 
                type="submit" 
                disabled={subscribed}
                className="absolute right-1.5 p-2 bg-royal-500 text-white rounded-lg hover:bg-royal-600 transition-colors disabled:bg-emerald-500"
              >
                {subscribed ? <Check size={12} /> : <ArrowRight size={12} />}
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Banner */}
        <div className="border-t border-slate-800/80 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-slate-500">
            &copy; {new Date().getFullYear()} AURA Maison. All rights reserved. Designed for elite representation.
          </p>
          
          {/* Payment Icons */}
          <div className="flex items-center space-x-3 opacity-60">
            <span className="text-[10px] text-slate-500 uppercase tracking-widest font-semibold mr-1">Secured By</span>
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_blue.svg" alt="Stripe" className="h-4 filter grayscale brightness-200" />
            <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="Paypal" className="h-4 filter grayscale brightness-200" />
          </div>
        </div>

      </div>
    </footer>
  );
}
