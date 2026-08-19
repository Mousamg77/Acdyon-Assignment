import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Circle, Clock, LayoutDashboard, GitMerge, ListTodo, Activity, MoreVertical, TrendingUp, Search, Bell, ExternalLink, ChevronRight, Zap } from 'lucide-react';

export default function DashboardPreview() {
  const [activeTab, setActiveTab] = useState('Overview');
  const [toastMessage, setToastMessage] = useState('');

  const handleAction = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const navItems = [
    { name: 'Overview', icon: <LayoutDashboard size={18} /> },
    { name: 'Projects', icon: <ListTodo size={18} /> },
    { name: 'Deployments', icon: <GitMerge size={18} /> },
    { name: 'Analytics', icon: <Activity size={18} /> }
  ];

  return (
    <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-32">
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.9 }}
            className="fixed bottom-8 max-w-sm right-8 bg-slate-900/95 backdrop-blur-md border border-slate-700/50 text-white px-6 py-4 rounded-2xl shadow-2xl z-50 flex items-center gap-3 font-medium overflow-hidden"
          >
            <div className="absolute top-0 left-0 w-1 h-full bg-indigo-500"></div>
            <Zap size={18} className="text-indigo-400" />
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>

      <motion.div 
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-3xl border border-slate-200/60 bg-white/50 backdrop-blur-2xl shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] flex flex-col md:flex-row overflow-hidden relative group/board"
      >
        <div className="absolute inset-0 bg-gradient-to-br from-white/60 to-slate-50/20 pointer-events-none -z-20"></div>

        {/* Sidebar */}
        <div className="w-full md:w-64 bg-slate-50/50 border-r border-slate-200/60 p-5 flex md:flex-col gap-2 overflow-x-auto md:overflow-visible shrink-0 relative z-10 backdrop-blur-sm">
          <div className="hidden md:flex items-center gap-3 px-3 py-2 text-slate-900 mb-6 font-bold tracking-tight text-lg">
             <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-violet-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/20">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2L2 7L12 12L22 7L12 2Z" fill="currentColor"/>
                  <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
             </div>
             Acme Inc.
          </div>
          
          <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider px-3 mb-2 hidden md:block">Main Menu</div>
          
          {navItems.map(item => {
            const isActive = activeTab === item.name;
            return (
              <button 
                key={item.name}
                onClick={() => {
                  setActiveTab(item.name);
                }}
                className={`relative flex items-center gap-3 px-4 py-3 rounded-xl font-medium whitespace-nowrap transition-colors z-10 w-full text-left outline-none ${
                  isActive ? 'text-indigo-700' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100/50'
                }`}
              >
                {isActive && (
                  <motion.div 
                    layoutId="sidebar-active"
                    className="absolute inset-0 bg-white border border-slate-200/50 rounded-xl -z-10 shadow-[0_2px_10px_-4px_rgba(0,0,0,0.1)]"
                    transition={{ type: "spring", stiffness: 350, damping: 30 }}
                  />
                )}
                <span className={isActive ? 'text-indigo-600' : 'text-slate-400'}>{item.icon}</span> 
                <span className="z-20 relative">{item.name}</span>
              </button>
            )
          })}
        </div>

        {/* Main Content */}
        <div className="flex-1 min-h-[600px] flex flex-col bg-white/70 relative z-20">
          {/* Header */}
          <div className="h-20 border-b border-slate-100 px-8 flex justify-between items-center bg-white/40 sticky top-0 z-30 backdrop-blur-md">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">{activeTab}</h2>
            <div className="flex items-center gap-4">
               <button onClick={() => handleAction('Search feature coming soon')} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors hidden sm:block">
                  <Search size={20} />
               </button>
               <button onClick={() => handleAction('No new notifications')} className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors relative">
                  <Bell size={20} />
                  <span className="absolute top-2 right-2.5 w-2 h-2 bg-rose-500 rounded-full ring-2 ring-white"></span>
               </button>
               <button 
                 onClick={() => handleAction('Initializing New Project Workflow...')}
                 className="bg-indigo-600 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-indigo-700 transition-all active:scale-95 shadow-lg shadow-indigo-600/20 flex items-center gap-2"
               >
                 + <span className="hidden sm:inline">New Project</span>
               </button>
            </div>
          </div>

          {/* Content Area */}
          <div className="p-8 flex-1 overflow-y-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="h-full"
              >
                {activeTab === 'Overview' && <OverviewTab handleAction={handleAction} />}
                {activeTab === 'Projects' && <ProjectsTab handleAction={handleAction} />}
                {activeTab === 'Deployments' && <DeploymentsTab handleAction={handleAction} />}
                {activeTab === 'Analytics' && <AnalyticsTab handleAction={handleAction} />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

// -----------------------------------------------------
// Tab Components
// -----------------------------------------------------

function OverviewTab({ handleAction }) {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <button onClick={() => handleAction('Filtering Active Projects')} className="text-left p-6 border border-slate-100 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow group focus:outline-none">
          <div className="flex justify-between items-start mb-4">
             <div className="p-3 bg-indigo-50 text-indigo-600 rounded-xl group-hover:scale-110 transition-transform"><ListTodo size={24} /></div>
             <span className="flex items-center text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full"><TrendingUp size={12} className="mr-1"/> +12%</span>
          </div>
          <p className="text-sm text-slate-500 font-medium mb-1">Active Projects</p>
          <p className="text-3xl font-extrabold text-slate-900 tracking-tight">12</p>
        </button>
        <button onClick={() => handleAction('Opening Task Manager')} className="text-left p-6 border border-slate-100 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow group focus:outline-none">
           <div className="flex justify-between items-start mb-4">
             <div className="p-3 bg-amber-50 text-amber-600 rounded-xl group-hover:scale-110 transition-transform"><Clock size={24} /></div>
             <span className="flex items-center text-xs font-semibold text-rose-600 bg-rose-50 px-2 py-1 rounded-full">-3 tasks</span>
          </div>
          <p className="text-sm text-slate-500 font-medium mb-1">Pending Tasks</p>
          <p className="text-3xl font-extrabold text-slate-900 tracking-tight">48</p>
        </button>
        <button onClick={() => handleAction('Viewing Analytics')} className="text-left p-6 border border-slate-100 rounded-2xl bg-white shadow-sm hover:shadow-md transition-shadow group focus:outline-none sm:col-span-2 lg:col-span-1">
          <div className="flex justify-between items-start mb-4">
             <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl group-hover:scale-110 transition-transform"><Activity size={24} /></div>
             <span className="flex items-center text-xs font-semibold text-emerald-600 bg-emerald-50 px-2 py-1 rounded-full"><TrendingUp size={12} className="mr-1"/> 99.9%</span>
          </div>
          <p className="text-sm text-slate-500 font-medium mb-1">System Uptime</p>
          <p className="text-3xl font-extrabold text-slate-900 tracking-tight">100%</p>
        </button>
      </div>

      <div className="border border-slate-100 rounded-2xl bg-white overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-slate-50 flex justify-between items-center bg-slate-50/50">
           <h3 className="text-lg font-bold text-slate-800">Recent Deployments</h3>
           <button onClick={() => handleAction('Viewing all deployments')} className="text-sm font-medium text-indigo-600 hover:text-indigo-700 flex items-center">View all <ChevronRight size={16} /></button>
        </div>
        <div className="divide-y divide-slate-100">
          <button onClick={() => handleAction('Opened Production logs for api-service')} className="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between p-6 hover:bg-slate-50/50 transition-colors group focus:outline-none gap-4">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 flex border-2 border-white items-center justify-center rounded-full bg-emerald-50 text-emerald-500 shadow-sm shrink-0">
                 <CheckCircle size={20} />
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">Production <span className="font-normal text-slate-500 mx-1">•</span> api-service</p>
                <p className="text-xs text-slate-500 font-mono mt-0.5">Commit: a1b2c3d (v2.4.1)</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
               <span className="px-2.5 py-1 bg-emerald-50 border border-emerald-100 text-emerald-700 text-xs font-semibold rounded-full hidden sm:block">Success</span>
               <span className="text-xs font-medium text-slate-400 w-16 text-right">2m ago</span>
               <MoreVertical size={18} className="text-slate-300 group-hover:text-slate-500 transition-colors" />
            </div>
          </button>
          
          <button onClick={() => handleAction('Viewing Staging build progress')} className="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between p-6 hover:bg-slate-50/50 transition-colors group focus:outline-none gap-4">
            <div className="flex items-center gap-4">
              <div className="h-10 w-10 flex border-2 border-white items-center justify-center rounded-full bg-amber-50 text-amber-500 shadow-sm shrink-0">
                 <div className="relative">
                    <Clock size={20} className="relative z-10" />
                    <div className="absolute inset-0 border-2 border-amber-500 rounded-full border-t-transparent animate-spin z-0"></div>
                 </div>
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">Staging <span className="font-normal text-slate-500 mx-1">•</span> web-client</p>
                <p className="text-xs text-slate-500 font-mono mt-0.5">Branch: feat/dashboard</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
               <span className="px-2.5 py-1 bg-amber-50 border border-amber-100 text-amber-700 text-xs font-semibold rounded-full hidden sm:block">Building</span>
               <span className="text-xs font-medium text-slate-400 w-16 text-right">Current</span>
               <MoreVertical size={18} className="text-slate-300 group-hover:text-slate-500 transition-colors" />
            </div>
          </button>
        </div>
      </div>
    </div>
  );
}

function ProjectsTab({ handleAction }) {
  const projects = [
    { title: 'DevFlow Core', icon: 'DF', color: 'from-indigo-500 to-violet-500', members: 4, progress: 78, updated: '2h ago' },
    { title: 'Mobile App V2', icon: 'MA', color: 'from-rose-500 to-orange-500', members: 3, progress: 45, updated: '5h ago' },
    { title: 'Landing Page Redesign', icon: 'LP', color: 'from-emerald-400 to-teal-500', members: 2, progress: 92, updated: '1d ago' },
    { title: 'Auth Service Migration', icon: 'AS', color: 'from-blue-500 to-cyan-500', members: 5, progress: 15, updated: '2d ago' },
  ];

  return (
    <div className="space-y-4">
      {projects.map((p, i) => (
        <div key={i} className="p-5 border border-slate-100 rounded-2xl hover:shadow-md transition-all flex flex-col sm:flex-row sm:items-center justify-between group bg-white focus-within:ring-2 ring-indigo-500/20">
            <div className="flex items-center gap-4 mb-4 sm:mb-0">
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${p.color} flex items-center justify-center text-white font-bold tracking-wider shadow-sm shrink-0`}>
                    {p.icon}
                </div>
                <div>
                   <h4 className="font-bold text-slate-900 text-lg mb-0.5">{p.title}</h4>
                   <p className="text-sm text-slate-500 font-medium">Updated {p.updated}</p>
                </div>
            </div>
            <div className="flex items-center gap-6 sm:gap-8 justify-between sm:justify-end w-full sm:w-auto">
                <div className="w-32 hidden md:block">
                    <div className="flex justify-between text-xs mb-1.5"><span className="text-slate-500 font-medium">Progress</span><span className="font-bold text-slate-700">{p.progress}%</span></div>
                    <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden shadow-inner">
                         <div className={`bg-gradient-to-r ${p.color} h-full rounded-full transition-all duration-1000`} style={{ width: `${p.progress}%`}}></div>
                    </div>
                </div>
                <div className="flex -space-x-3 hover:space-x-[-8px] transition-all cursor-pointer" onClick={() => handleAction(`Viewing members for ${p.title}`)}>
                    {[...Array(p.members)].map((_, idx) => (
                        <div key={idx} className="w-9 h-9 rounded-full border-2 border-white bg-slate-200 overflow-hidden shadow-sm">
                            <img src={`https://i.pravatar.cc/100?img=${(i * 10) + idx + 1}`} alt="Avatar" className="w-full h-full object-cover" />
                        </div>
                    ))}
                </div>
                <button onClick={() => handleAction(`Opened settings for ${p.title}`)} className="text-slate-300 hover:text-indigo-600 transition-colors p-2 rounded-lg hover:bg-indigo-50 focus:outline-none">
                    <ExternalLink size={20} />
                </button>
            </div>
        </div>
      ))}
    </div>
  );
}

function DeploymentsTab({ handleAction }) {
  return (
    <div className="bg-white rounded-2xl border border-slate-100 overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
            <table className="w-full text-left text-sm whitespace-nowrap">
                <thead className="bg-slate-50/80 border-b border-slate-100 text-slate-500 font-semibold tracking-wide text-xs uppercase">
                    <tr>
                        <th className="px-6 py-4">Environment</th>
                        <th className="px-6 py-4">Commit Hash</th>
                        <th className="px-6 py-4 hidden sm:table-cell">Branching</th>
                        <th className="px-6 py-4">Status</th>
                        <th className="px-6 py-4 text-right">Time</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                    {[
                      { env: 'Production', color: 'emerald', commit: 'update auth provider (a1b2c3d)', branch: 'main', status: 'Ready', time: '2m ago' },
                      { env: 'Staging', color: 'amber', commit: 'add dashboard skeleton (f9g8h7j)', branch: 'feat/dashboard', status: 'Building', time: '14m ago' },
                      { env: 'Development', color: 'slate', commit: 'fix navbar z-index (x5y4z3w)', branch: 'fix/navbar', status: 'Queued', time: '1h ago' },
                      { env: 'Production', color: 'emerald', commit: 'hotfix database query (k9m8n7p)', branch: 'hotfix/db', status: 'Ready', time: 'Yesterday' },
                      { env: 'Staging', color: 'rose', commit: 'test coverage drop (v2w3x4y)', branch: 'feat/tests', status: 'Failed', time: 'Yesterday' },
                    ].map((row, i) => (
                      <tr key={i} className="hover:bg-slate-50/50 transition-colors group">
                          <td className="px-6 py-4 font-bold text-slate-800 flex items-center gap-3">
                              <span className={`w-2 h-2 rounded-full bg-${row.color}-500 shadow-[0_0_8px_rgba(0,0,0,0.2)] shadow-${row.color}-500/50`}></span>
                              {row.env}
                          </td>
                          <td className="px-6 py-4 font-mono text-xs text-slate-600">
                             <div className="bg-slate-100 px-2 py-1 rounded inline-flex items-center hover:bg-slate-200 cursor-pointer transition-colors" onClick={() => handleAction(`Viewing commit ${row.commit}`)}>
                                {row.commit}
                             </div>
                          </td>
                          <td className="px-6 py-4 hidden sm:table-cell">
                             <span className="flex items-center text-slate-500 gap-1.5 font-medium"><GitMerge size={14}/> {row.branch}</span>
                          </td>
                          <td className="px-6 py-4">
                              <span className={`px-2.5 py-1 bg-${row.color}-50 text-${row.color}-700 rounded-full text-xs font-bold tracking-wide border border-${row.color}-200/50`}>
                                {row.status}
                              </span>
                          </td>
                          <td className="px-6 py-4 text-right text-slate-400 font-medium">{row.time}</td>
                      </tr>
                    ))}
                </tbody>
            </table>
        </div>
    </div>
  );
}

function AnalyticsTab({ handleAction }) {
  const chartHeights = [30, 45, 35, 60, 40, 80, 50, 75, 45, 90, 65, 85, 30, 50];
  
  return (
    <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
             <div className="p-6 border border-slate-100 rounded-2xl bg-white shadow-sm relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-500/10 rounded-bl-full -mr-4 -mt-4"></div>
                 <p className="text-sm text-slate-500 font-semibold mb-2 uppercase tracking-wide">Total Deployments</p>
                 <div className="flex items-end gap-3">
                     <span className="text-4xl font-extrabold text-slate-900 tracking-tight">1,284</span>
                     <span className="text-sm bg-emerald-50 text-emerald-600 px-2 py-1 rounded-md font-bold flex items-center mb-1"><TrendingUp size={14} className="mr-1"/> 12%</span>
                 </div>
             </div>
             <div className="p-6 border border-slate-100 rounded-2xl bg-white shadow-sm relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-24 h-24 bg-sky-500/10 rounded-bl-full -mr-4 -mt-4"></div>
                 <p className="text-sm text-slate-500 font-semibold mb-2 uppercase tracking-wide">Avg Build Time</p>
                 <div className="flex items-end gap-3">
                     <span className="text-4xl font-extrabold text-slate-900 tracking-tight">2m 14s</span>
                     <span className="text-sm bg-emerald-50 text-emerald-600 px-2 py-1 rounded-md font-bold flex items-center mb-1"><TrendingUp size={14} className="mr-1"/> 8%</span>
                 </div>
             </div>
             <div className="p-6 border border-slate-100 rounded-2xl bg-white shadow-sm relative overflow-hidden">
                 <div className="absolute top-0 right-0 w-24 h-24 bg-rose-500/10 rounded-bl-full -mr-4 -mt-4"></div>
                 <p className="text-sm text-slate-500 font-semibold mb-2 uppercase tracking-wide">Error Rate</p>
                 <div className="flex items-end gap-3">
                     <span className="text-4xl font-extrabold text-slate-900 tracking-tight">1.2%</span>
                     <span className="text-sm bg-rose-50 text-rose-600 px-2 py-1 rounded-md font-bold flex items-center mb-1"> +0.4%</span>
                 </div>
             </div>
        </div>
        
        <div className="p-8 border border-slate-100 rounded-2xl bg-white shadow-sm">
            <div className="flex justify-between items-center mb-8">
               <h4 className="text-lg font-bold text-slate-900">Deployment Frequency</h4>
               <button onClick={() => handleAction('Exporting chart data')} className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 bg-indigo-50 px-3 py-1.5 rounded-lg transition-colors">Export CSV</button>
            </div>
            <div className="h-48 flex items-end justify-between gap-1 sm:gap-2">
                 {chartHeights.map((h, i) => (
                      <div key={i} className="flex-1 bg-indigo-50 hover:bg-slate-100 transition-colors rounded-t-lg relative group h-full flex items-end isolate cursor-pointer" onClick={() => handleAction(`Viewing stats for day ${i+1}`)}>
                          <div className="w-full bg-gradient-to-t from-indigo-600 to-indigo-400 rounded-t-sm sm:rounded-t-md transition-all duration-500 group-hover:opacity-90 relative z-10 shadow-sm" style={{height: `${h}%`}}>
                             <div className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                          </div>
                      </div>
                 ))}
            </div>
            <div className="flex justify-between mt-6 pt-6 border-t border-slate-100 text-xs font-semibold text-slate-400 uppercase tracking-widest hidden sm:flex">
                 <span>May 1</span>
                 <span>May 7</span>
                 <span>May 14</span>
            </div>
        </div>
    </div>
  );
}
