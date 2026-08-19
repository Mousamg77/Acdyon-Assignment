import React, { useState } from 'react';
import { GitCommit, Play, Box } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProductShowcase() {
  const [activeTab, setActiveTab] = useState('projects');

  const content = {
    projects: {
      title: 'Organize beautifully.',
      img: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=2000&auto=format&fit=crop',
      desc: 'Seamless drag-and-drop boards to manage sprints.',
      icon: <Box className="text-indigo-500" size={24} />
    },
    github: {
      title: 'Syncs with your code.',
      img: 'https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?q=80&w=2000&auto=format&fit=crop',
      desc: 'Deep GitHub integration maps commits directly to tasks.',
      icon: <GitCommit className="text-slate-900" size={24} />
    },
    deployments: {
      title: 'Ship with confidence.',
      img: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?q=80&w=2000&auto=format&fit=crop',
      desc: 'Automated CI/CD dashboards integrated into your workspace.',
      icon: <Play className="text-brand-500" size={24} />
    }
  };

  return (
    <section id="product" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
            Your entire workflow.<br/>One intelligent workspace.
          </h2>
        </div>

        <div className="flex flex-col md:flex-row gap-8 items-start">
          <div className="w-full md:w-1/3 flex flex-col gap-4">
            {Object.keys(content).map((key) => (
              <button
                key={key}
                onClick={() => setActiveTab(key)}
                className={`p-6 text-left rounded-xl transition-all border-2 ${activeTab === key ? 'border-brand-500 bg-brand-50/30 shadow-md' : 'border-transparent hover:bg-slate-50'}`}
              >
                <div className="flex items-center gap-3 mb-3">
                  {content[key].icon}
                  <h3 className="text-xl font-bold text-slate-800 capitalize">{key}</h3>
                </div>
                <p className="text-slate-600">{content[key].desc}</p>
              </button>
            ))}
          </div>

          <div className="w-full md:w-2/3">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-slate-200 aspect-[4/3] bg-slate-100 flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="absolute inset-0"
                >
                  <img src={content[activeTab].img} alt={content[activeTab].title} className="w-full h-full object-cover opacity-80" />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent flex items-end p-8">
                    <h3 className="text-3xl font-bold text-white shadow-sm">{content[activeTab].title}</h3>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
