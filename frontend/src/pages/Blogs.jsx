import React from 'react';
import { Calendar, User, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';

export default function Blogs() {
  const posts = [
    {
      title: "The Horology Vanguard: Synthesizing Titanium Encasing",
      desc: "An exploration into advanced quartz calibers and titanium alloys casing designs. Discover what marks mechanical horology as the ultimate jewelry accessory.",
      author: "Edward Vance",
      date: "Jun 24, 2026",
      image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600",
      tag: "Design Theory"
    },
    {
      title: "Acoustic Spaces: How Circadian Rhythms Govern Modern Listening",
      desc: "Delve into custom acoustic tuning, ambient spectrums, and frequency isolation. Understand why active noise cancellation is key to digital wellness.",
      author: "Victoria Sterling",
      date: "May 18, 2026",
      image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600",
      tag: "Tech Circle"
    },
    {
      title: "Bespoke Luggage: An Anatomy of Top-Grain Italian Leathers",
      desc: "Uncover vegetable tanning secrets and double reinforced brass fittings. Why vegetable leather handles traveling wear with elegant, graceful aging.",
      author: "Alexander Mercer",
      date: "Apr 05, 2026",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600",
      tag: "Craftsmanship"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <div className="text-center max-w-lg mx-auto space-y-3">
        <span className="text-[10px] font-bold tracking-[0.25em] text-royal-500 uppercase">THE MAISON PRESS</span>
        <h1 className="text-3xl sm:text-4xl font-heading font-extrabold tracking-tight">Editorial Journal</h1>
        <p className="text-xs text-slate-400 dark:text-slate-500 font-body">Read our curated reports and designer columns regarding luxury craftsmanship and tech evolution.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {posts.map((post, idx) => (
          <article 
            key={idx}
            className="group bg-white dark:bg-slate-900/20 border border-slate-100 dark:border-slate-800/40 rounded-3xl overflow-hidden hover:shadow-premium transition-all duration-300 flex flex-col h-full"
          >
            {/* Image Frame */}
            <div className="aspect-[16/10] overflow-hidden bg-slate-100 relative">
              <span className="absolute top-4 left-4 z-10 px-2 py-0.5 bg-slate-950 text-white text-[8px] font-bold uppercase tracking-widest rounded">
                {post.tag}
              </span>
              <img 
                src={post.image} 
                alt="" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* Info Frame */}
            <div className="p-5 flex flex-col flex-grow space-y-3">
              <div className="flex items-center space-x-3.5 text-[9px] text-slate-400 font-bold uppercase tracking-wider">
                <span className="flex items-center space-x-1"><Calendar size={10} /> <span>{post.date}</span></span>
                <span className="flex items-center space-x-1"><User size={10} /> <span>{post.author}</span></span>
              </div>
              <h3 className="font-heading font-bold text-sm sm:text-base text-slate-850 dark:text-slate-100 line-clamp-1 group-hover:text-royal-500 transition-colors">
                {post.title}
              </h3>
              <p className="text-xs text-slate-400 dark:text-slate-500 font-body leading-relaxed line-clamp-3">
                {post.desc}
              </p>

              <button
                onClick={() => toast.success("Article reading is a mock placeholder function")}
                className="pt-2 mt-auto text-[10px] font-extrabold uppercase tracking-widest text-royal-500 flex items-center space-x-1 group/btn"
              >
                <span>Read Full Essay</span>
                <ArrowRight size={10} className="group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
