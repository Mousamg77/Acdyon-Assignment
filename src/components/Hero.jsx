import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-6">
          Build better. <span className="text-brand-500">Ship faster.</span>
        </h1>
        <p className="max-w-2xl mx-auto text-lg md:text-xl text-slate-600 mb-10 pb-2">
          DevFlow brings projects, tasks, deployments and engineering insights into one intelligent workspace.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button onClick={() => document.getElementById('cta')?.scrollIntoView({behavior: 'smooth'})} className="w-full sm:w-auto px-8 py-4 bg-brand-500 hover:bg-brand-600 text-white rounded-xl font-semibold transition-all shadow-lg hover:shadow-brand-500/25 flex items-center justify-center gap-2">
            Start Building <ArrowRight size={20} />
          </button>
          <button onClick={() => document.getElementById('product')?.scrollIntoView({behavior: 'smooth'})} className="w-full sm:w-auto px-8 py-4 bg-white text-slate-700 hover:bg-slate-50 border border-slate-200 rounded-xl font-semibold transition-all flex items-center justify-center gap-2 shadow-sm">
            <Play size={20} className="text-slate-400" /> Explore Demo
          </button>
        </div>
      </div>
      
      {/* Background decoration */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-brand-50 opacity-50 rounded-full blur-3xl -z-10 pointer-events-none"></div>
    </section>
  );
}
