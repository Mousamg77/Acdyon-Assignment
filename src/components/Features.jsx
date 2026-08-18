import React from 'react';
import { KanbanSquare, Rocket, LineChart } from 'lucide-react';

export default function Features() {
  const features = [
    {
      icon: <KanbanSquare size={24} className="text-brand-500" />,
      title: 'Project Management',
      description: 'Organize projects, milestones and priorities without losing context across teams.',
    },
    {
      icon: <Rocket size={24} className="text-brand-500" />,
      title: 'Deployment Tracking',
      description: 'See exactly what\'s shipping, what\'s building and what\'s ready for production.',
    },
    {
      icon: <LineChart size={24} className="text-brand-500" />,
      title: 'Engineering Insights',
      description: 'Understand your team\'s progress with meaningful development metrics and trends.',
    },
  ];

  return (
    <section id="features" className="py-24 bg-slate-50 border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Built for modern teams</h2>
          <p className="text-lg text-slate-600">
            Automate the busywork and focus on shipping features. DevFlow provides everything you need out of the box.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-brand-50 rounded-xl flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold text-slate-900 mb-3">{feature.title}</h3>
              <p className="text-slate-600 leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
