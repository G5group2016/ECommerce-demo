import React, { useState } from 'react';
import { MapPin, Mail, Phone, Clock, Send } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Inquiry received! Our concierge will contact you within 12 hours.", {
        icon: '✉️',
        style: { background: '#0f172a', color: '#fff', borderRadius: '12px' }
      });
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 1200);
  };

  const showrooms = [
    { city: "New York Showroom", street: "742 Fifth Avenue", phone: "+1 (212) 555-0199", email: "ny@aura.com" },
    { city: "Paris Atelier", street: "88 Rue de l'Université", phone: "+33 (1) 42 27 92 00", email: "paris@aura.com" },
    { city: "London Studio", street: "22 Savile Row", phone: "+44 (20) 7946 0958", email: "london@aura.com" }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-16">
      
      {/* Header */}
      <div className="text-center max-w-lg mx-auto space-y-3">
        <span className="text-[10px] font-bold tracking-[0.25em] text-royal-500 uppercase">AURA CONCIERGE</span>
        <h1 className="text-3xl sm:text-4xl font-heading font-extrabold tracking-tight">Connect With Us</h1>
        <p className="text-xs text-slate-400 dark:text-slate-500 font-body">Reach out to our customer care team or visit one of our bespoke showrooms.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 items-start">
        
        {/* Left Columns: Showrooms details */}
        <div className="lg:col-span-1 space-y-6">
          <div className="p-5 rounded-3xl bg-white dark:bg-slate-900/20 border border-slate-100 dark:border-slate-800/40 shadow-premium space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider flex items-center space-x-1.5">
              <Clock size={16} className="text-royal-500" />
              <span>Business Hours</span>
            </h3>
            <div className="space-y-1.5 text-xs text-slate-500 dark:text-slate-400">
              <div className="flex justify-between font-medium"><span>Monday - Friday</span> <span>09:00 AM - 08:00 PM EST</span></div>
              <div className="flex justify-between font-medium"><span>Saturday - Sunday</span> <span>10:00 AM - 06:00 PM EST</span></div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xs uppercase font-bold tracking-widest text-slate-400">Global Locations</h3>
            <div className="space-y-4">
              {showrooms.map((room, idx) => (
                <div key={idx} className="p-5 rounded-3xl bg-white dark:bg-slate-900/10 border border-slate-100 dark:border-slate-850 space-y-2 text-xs font-semibold">
                  <h4 className="font-heading font-bold text-slate-950 dark:text-white text-sm">{room.city}</h4>
                  <p className="text-slate-500 dark:text-slate-400 flex items-center space-x-1.5">
                    <MapPin size={12} className="text-slate-400" />
                    <span>{room.street}</span>
                  </p>
                  <p className="text-slate-500 dark:text-slate-400 flex items-center space-x-1.5">
                    <Phone size={12} className="text-slate-400" />
                    <span>{room.phone}</span>
                  </p>
                  <p className="text-slate-500 dark:text-slate-400 flex items-center space-x-1.5">
                    <Mail size={12} className="text-slate-400" />
                    <span>{room.email}</span>
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Columns: Email message form */}
        <div className="lg:col-span-2 p-6 rounded-3xl bg-white dark:bg-slate-900/20 border border-slate-100 dark:border-slate-800/40 shadow-premium space-y-6">
          <h2 className="text-xl font-heading font-extrabold tracking-tight">Concierge Inquiry</h2>
          
          <form onSubmit={handleSubmit} className="space-y-4 text-xs font-semibold">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-slate-500">Your Name</label>
                <input
                  type="text" required placeholder="Alex Mercer"
                  value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full pl-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-slate-500">Email Address</label>
                <input
                  type="email" required placeholder="alex@mercer.com"
                  value={formData.email} onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-slate-500">Subject</label>
              <input
                type="text" required placeholder="Premium Customization Inquiry"
                value={formData.subject} onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                className="w-full pl-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none"
              />
            </div>

            <div className="space-y-1">
              <label className="text-slate-500">Inquiry Message</label>
              <textarea
                required rows="6" placeholder="Detail your request..."
                value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="w-full pl-3.5 py-2.5 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-850 rounded-xl focus:outline-none"
              />
            </div>

            <button
              type="submit" disabled={loading}
              className="w-full sm:w-auto flex items-center justify-center space-x-2 px-6 py-3.5 bg-gradient-to-r from-royal-500 to-purple-600 hover:from-royal-600 hover:to-purple-700 text-white rounded-xl font-bold uppercase tracking-wider transition-all disabled:opacity-50"
            >
              <span>{loading ? 'Submitting...' : 'Send Inquiry'}</span>
              {!loading && <Send size={14} />}
            </button>
          </form>
        </div>

      </div>

      {/* Showroom Map Mockup */}
      <div className="rounded-3xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950/40 h-80 flex flex-col items-center justify-center space-y-3 relative text-center px-4">
        <div className="absolute inset-0 bg-cover bg-center opacity-10" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=1920')` }} />
        <MapPin size={32} className="text-royal-500 animate-bounce relative z-10" />
        <h3 className="font-heading font-extrabold relative z-10">Showroom Maps Coordinates</h3>
        <p className="text-xs text-slate-500 max-w-sm mx-auto relative z-10">Maps interfaces placeholder. Client installations can link to active Map interfaces.</p>
      </div>

    </div>
  );
}
