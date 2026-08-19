import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [showEasterEgg, setShowEasterEgg] = useState(false);

  const handleLogoClick = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    if (newCount === 5) {
      setShowEasterEgg(true);
      setTimeout(() => setShowEasterEgg(false), 3000);
      setClickCount(0);
    }
  };

  return (
    <nav className="fixed w-full z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center">
            <button 
              onClick={handleLogoClick}
              className="text-xl font-bold tracking-tighter text-slate-900 focus:outline-none"
            >
              DEV<span className="text-brand-500">FLOW</span>
            </button>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-8">
            <a href="#product" className="text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium">Product</a>
            <a href="#features" className="text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium">Features</a>
            <button onClick={() => document.getElementById('cta')?.scrollIntoView({behavior: 'smooth'})} className="bg-brand-500 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-brand-600 transition-colors">
              Get Started
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-600 hover:text-slate-900 focus:outline-none"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-b border-slate-100 px-4 pt-2 pb-6 space-y-4">
          <a href="#product" onClick={() => setIsOpen(false)} className="block text-slate-600 text-base font-medium">Product</a>
          <a href="#features" onClick={() => setIsOpen(false)} className="block text-slate-600 text-base font-medium">Features</a>
          <button onClick={() => { setIsOpen(false); document.getElementById('cta')?.scrollIntoView({behavior: 'smooth'}); }} className="w-full bg-brand-500 text-white px-4 py-2 rounded-lg text-base font-medium hover:bg-brand-600 transition-colors">
            Get Started
          </button>
        </div>
      )}

      {/* Easter Egg Toast */}
      <AnimatePresence>
        {showEasterEgg && (
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.9 }}
            animate={{ opacity: 1, y: 20, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed top-16 left-1/2 transform -translate-x-1/2 bg-slate-900 text-white px-6 py-3 rounded-full shadow-lg z-50 text-sm font-medium flex items-center"
          >
            🚀 You found the secret! Now go ship something.
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
