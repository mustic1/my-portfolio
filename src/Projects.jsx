import React from 'react';
import { Link } from 'react-router-dom';

const Projects = () => {
  return (
    <div className="max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-700">
      {/* Navigation Header */}
      <div className="flex justify-between items-center mb-12">
        <Link to="/" className="text-black hover:text-orange-600 transition-colors flex items-center gap-2 font-bold uppercase tracking-tighter text-sm">
          ← Back to Overview
        </Link>
        <h2 className="text-3xl font-black text-black italic">Project Archive</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 text-left">
        
        {/* 1. FEATURED: System Integration (Karlstad University Project) */}
        <div className="md:col-span-12 bg-white border-2 border-slate-100 p-10 rounded-[2.5rem] shadow-sm hover:border-orange-500 transition-all">
          <div className="flex flex-col md:flex-row justify-between items-start gap-6">
            <div className="max-w-3xl">
              <span className="text-orange-600 font-black uppercase tracking-widest text-xs">University Case Study: Karlstad</span>
              <h3 className="text-4xl font-black text-black mt-2 mb-4 tracking-tighter">Middleware PoC: Dynamic Commercials AB</h3>
              <p className="text-xl text-black font-medium leading-relaxed mb-6">
                A Java-based middleware Proof of Concept (PoC) designed to bridge a lead generation service with the <span className="text-blue-600 font-bold">Dolibarr ERP/CRM</span>. 
                Automates weekly lead ingestion and monthly sales commission reporting for <span className="text-blue-600 font-bold">Visma Salary</span> systems.
              </p>
              <div className="flex flex-wrap gap-3">
                {['Java', 'ERP Integration', 'CRM Automation', 'Visma API'].map(tag => (
                  <span key={tag} className="bg-slate-100 text-black font-black text-[10px] px-4 py-2 rounded-full uppercase border border-slate-200">{tag}</span>
                ))}
              </div>
            </div>
            <div className="w-full md:w-64 h-48 bg-slate-50 rounded-3xl border border-slate-100 flex items-center justify-center text-5xl">
              ⚙️
            </div>
          </div>
        </div>

        {/* 2. Android Development Showcase */}
        <div className="md:col-span-7 bg-black text-white p-10 rounded-[3rem] group hover:shadow-2xl transition-all">
          <div className="flex justify-between items-start mb-6">
            <h3 className="text-3xl font-bold italic tracking-tight">Mobile E-Commerce</h3>
            <span className="bg-white/10 text-white text-[10px] font-black px-3 py-1 rounded-full border border-white/20 uppercase tracking-widest">
              Android Studio
            </span>
          </div>
          <p className="text-slate-300 text-lg mb-8 font-medium">
            Developing native Android e-commerce applications with integrated product catalogs, 
            secure checkout flows, and Material Design UI components.
          </p>
          <div className="h-56 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 group-hover:bg-white/10 transition-colors">
             <span className="text-7xl group-hover:scale-110 transition-transform">🛍️</span>
          </div>
        </div>

        {/* 3. Information Systems Architecture */}
        <div className="md:col-span-5 bg-white border-2 border-slate-100 p-10 rounded-[3rem] flex flex-col justify-between hover:border-blue-500 transition-all">
          <div>
            <h3 className="text-2xl font-black text-black mb-4 uppercase tracking-tighter italic">System Design</h3>
            <p className="text-black font-semibold text-lg leading-snug mb-6">
              Specializing in Information Systems architecture, focusing on database normalization and 
              efficient backend data flow for enterprise-grade applications.
            </p>
          </div>
          <div className="space-y-3">
             <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-black font-black text-xs uppercase text-center tracking-widest">UML Modeling</div>
             <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 text-black font-black text-xs uppercase text-center tracking-widest">SQL Architecture</div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Projects;