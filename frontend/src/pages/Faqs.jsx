import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

export default function Faqs() {
  const [openIdx, setOpenIdx] = useState(0);

  const items = [
    { q: "Are the products authentic and covered by warranty?", a: "Absolutely. All items featured on AURA represent authentic designs sourced directly from the respective creators. Every acoustic, horological, and couture product carries a minimum 2-year international warranty." },
    { q: "What is your complimentary delivery and shipping courier timeline?", a: "We provide priority complimentary shipping on all orders over $250. Orders are processed by our logistics hub within 24 hours, and shipping time ranges from 2 to 5 business days globally depending on the shipping destination." },
    { q: "What is the policy regarding luxury returns and replacements?", a: "We offer a priority 30-day exchange and returns policy. Returns must be shipped in their original premium boxes, unworn and including all security tags. Return shipping is handled by scheduling a complimentary courier pickup." },
    { q: "Can I apply multiple discount promo codes to a single checkout order?", a: "Only one discount coupon can be applied per invoice checkout transaction. Promo codes like LUXURY15 can be combined with other sitewide free delivery milestones." }
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8 min-h-[60vh]">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-heading font-extrabold tracking-tight">Customer Support & FAQs</h1>
        <p className="text-xs text-slate-400 font-body">Find immediate solutions to common questions regarding delivery, custom orders, and policies.</p>
      </div>

      <div className="space-y-4">
        {items.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div 
              key={idx} 
              className="p-5 rounded-2xl bg-white dark:bg-slate-900/20 border border-slate-100 dark:border-slate-800/40 shadow-sm space-y-3"
            >
              <button
                onClick={() => setOpenIdx(isOpen ? -1 : idx)}
                className="w-full flex items-center justify-between text-left focus:outline-none"
              >
                <span className="text-xs sm:text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                  <HelpCircle size={16} className="text-royal-500 flex-shrink-0" />
                  <span>{item.q}</span>
                </span>
                {isOpen ? <ChevronUp size={14} className="text-slate-400" /> : <ChevronDown size={14} className="text-slate-400" />}
              </button>
              
              {isOpen && (
                <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400 font-body pl-6 border-l border-slate-100 dark:border-slate-800 animate-in fade-in duration-300">
                  {item.a}
                </p>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
