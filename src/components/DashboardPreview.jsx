import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, Circle, Clock, LayoutDashboard, GitMerge, ListTodo, Activity } from 'lucide-react';

export default function DashboardPreview() {
  return (
    <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto pb-24">
      <motion.div 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="rounded-2xl border border-slate-200 bg-white shadow-2xl flex flex-col md:flex-row overflow-hidden"
      >
        {/* Sidebar Mock */}
        <div className="w-full md:w-64 bg-slate-50 border-r border-slate-200 p-4 flex md:flex-col gap-2 overflow-x-auto md:overflow-visible">
          <div className="hidden md:flex items-center gap-2 px-3 py-2 text-slate-800 font-bold mb-4">
            <LayoutDashboard size={20} className="text-brand-500" />
            Workspace
          </div>
          <button className="flex items-center gap-3 px-3 py-2 bg-white text-brand-600 rounded-lg shadow-sm font-medium whitespace-nowrap border border-slate-200">
            <LayoutDashboard size={18} /> Overview
          </button>
          <button className="flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium whitespace-nowrap transition-colors">
            <ListTodo size={18} /> Projects
          </button>
          <button className="flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium whitespace-nowrap transition-colors">
            <GitMerge size={18} /> Deployments
          </button>
          <button className="flex items-center gap-3 px-3 py-2 text-slate-600 hover:bg-slate-100 rounded-lg font-medium whitespace-nowrap transition-colors">
            <Activity size={18} /> Analytics
          </button>
        </div>

        {/* Main Content Mock */}
        <div className="flex-1 p-6 md:p-8 bg-white">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-2xl font-bold text-slate-800">Overview</h2>
            <button className="bg-slate-900 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-800 transition-colors">
              + New Project
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            {/* Stats */}
            <div className="p-5 border border-slate-100 rounded-xl bg-gradient-to-br from-brand-50 to-white">
              <p className="text-sm text-slate-500 font-medium mb-1">Active Projects</p>
              <p className="text-3xl font-bold text-slate-800">12</p>
            </div>
            <div className="p-5 border border-slate-100 rounded-xl bg-white shadow-sm">
              <p className="text-sm text-slate-500 font-medium mb-1">Pending Tasks</p>
              <p className="text-3xl font-bold text-slate-800">48</p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold text-slate-800 mb-4 border-b border-slate-100 pb-2">Deployment Activity</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3 hover:bg-slate-50 transition-colors rounded-lg group border border-transparent hover:border-slate-100 cursor-pointer">
                <div className="flex items-center gap-3">
                  <CheckCircle2 className="text-brand-500" size={20} />
                  <div>
                    <p className="text-sm font-medium text-slate-800">Production</p>
                    <p className="text-xs text-slate-500">api-service v2.4.1</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-brand-50 text-brand-700 text-xs font-semibold rounded-full">Deployed</span>
              </div>
              <div className="flex items-center justify-between p-3 hover:bg-slate-50 transition-colors rounded-lg group border border-transparent hover:border-slate-100 cursor-pointer">
                <div className="flex items-center gap-3">
                  <Clock className="text-amber-500" size={20} />
                  <div>
                    <p className="text-sm font-medium text-slate-800">Staging</p>
                    <p className="text-xs text-slate-500">web-client feat/dashboard</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-amber-50 text-amber-700 text-xs font-semibold rounded-full">Building</span>
              </div>
              <div className="flex items-center justify-between p-3 hover:bg-slate-50 transition-colors rounded-lg group border border-transparent hover:border-slate-100 cursor-pointer">
                <div className="flex items-center gap-3">
                  <Circle className="text-slate-400" size={20} />
                  <div>
                    <p className="text-sm font-medium text-slate-800">Development</p>
                    <p className="text-xs text-slate-500">auth-service fix/token</p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-slate-100 text-slate-600 text-xs font-semibold rounded-full">Ready</span>
              </div>
            </div>
          </div>

        </div>
      </motion.div>
    </section>
  );
}
