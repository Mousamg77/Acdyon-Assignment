import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        
        <div className="flex flex-col items-center md:items-start">
          <span className="text-xl font-bold tracking-tighter text-slate-900 mb-2">
            DEV<span className="text-brand-500">FLOW</span>
          </span>
          <p className="text-sm text-slate-500 text-center md:text-left">
            © {new Date().getFullYear()} DevFlow. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-6 text-sm font-medium text-slate-500">
          <a href="#" className="hover:text-slate-900 transition-colors">Twitter</a>
          <a href="#" className="hover:text-slate-900 transition-colors">GitHub</a>
          <a href="#" className="hover:text-slate-900 transition-colors">Privacy</a>
          <a href="#" className="hover:text-slate-900 transition-colors">Terms</a>
        </div>
      </div>
    </footer>
  );
}
