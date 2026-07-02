import React from 'react';

export default function SkeletonCard() {
  return (
    <div className="border border-slate-100 dark:border-slate-800/40 rounded-2xl p-4 space-y-4 animate-pulse bg-white dark:bg-slate-900/20">
      {/* Image Block */}
      <div className="aspect-[4/5] bg-slate-200 dark:bg-slate-800 rounded-xl" />
      {/* Brand Label */}
      <div className="h-3 w-1/4 bg-slate-200 dark:bg-slate-800 rounded" />
      {/* Title */}
      <div className="h-4 w-3/4 bg-slate-200 dark:bg-slate-800 rounded" />
      {/* Details Row */}
      <div className="flex justify-between items-center pt-2">
        <div className="h-4 w-1/3 bg-slate-200 dark:bg-slate-800 rounded" />
        <div className="h-4 w-10 bg-slate-200 dark:bg-slate-800 rounded-full" />
      </div>
    </div>
  );
}
