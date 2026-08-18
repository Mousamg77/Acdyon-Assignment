import React from 'react';

export default function CTA() {
  return (
    <section className="py-20 relative overflow-hidden bg-slate-900">
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-brand-500 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-indigo-500 rounded-full blur-3xl opacity-20"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
          Ready to ship?
        </h2>
        <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
          Join modern teams that use DevFlow to build better software, faster and with less friction.
        </p>
        <button className="px-8 py-4 bg-brand-500 hover:bg-brand-400 text-white rounded-xl font-bold transition-all shadow-lg hover:shadow-brand-500/50 text-lg">
          Get Started for Free
        </button>
      </div>
    </section>
  );
}
