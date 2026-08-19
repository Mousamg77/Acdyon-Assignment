import React, { useState } from 'react';
import { Loader2 } from 'lucide-react';

export default function CTA() {
  const [isDeploying, setIsDeploying] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleCTAClick = () => {
    setIsDeploying(true);
    setTimeout(() => {
      setIsDeploying(false);
      setIsSuccess(true);
      setTimeout(() => setIsSuccess(false), 3000);
    }, 1500);
  };

  return (
    <section id="cta" className="py-20 relative overflow-hidden bg-slate-900">
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-brand-500 rounded-full blur-3xl opacity-20"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-96 h-96 bg-indigo-500 rounded-full blur-3xl opacity-20"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6">
          Ready to ship?
        </h2>
        <p className="text-xl text-slate-300 mb-10 max-w-2xl mx-auto">
          Join modern teams that use DevFlow to build better software, faster and with less friction.
        </p>
        <button 
          onClick={handleCTAClick}
          disabled={isDeploying || isSuccess}
          className={`px-8 py-4 rounded-xl font-bold transition-all shadow-lg text-lg flex items-center justify-center mx-auto gap-2 w-full sm:w-auto min-w-[240px]
            ${isSuccess ? 'bg-emerald-500 hover:bg-emerald-500 text-white shadow-emerald-500/50' : 
              isDeploying ? 'bg-brand-600 cursor-not-allowed text-white' : 
              'bg-brand-500 hover:bg-brand-400 text-white hover:shadow-brand-500/50'}`}
        >
          {isDeploying ? (
            <><Loader2 className="animate-spin" size={24} /> Setting up...</>
          ) : isSuccess ? (
            'Workspace Ready! '
          ) : (
            'Get Started for Free'
          )}
        </button>
      </div>
    </section>
  );
}
