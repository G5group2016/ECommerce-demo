import React from 'react';

export default function Loader({ fullPage = false }) {
  if (fullPage) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 backdrop-blur-xl">
        <div className="flex flex-col items-center space-y-4 p-8 rounded-2xl glass-dark">
          <div className="h-10 w-10 border-4 border-royal-500/20 border-t-royal-500 rounded-full animate-spin" />
          <span className="text-xs font-semibold tracking-widest uppercase text-royal-500 font-heading">
            A U R A
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full py-12 flex items-center justify-center">
      <div className="h-8 w-8 border-4 border-royal-500/20 border-t-royal-500 rounded-full animate-spin" />
    </div>
  );
}
