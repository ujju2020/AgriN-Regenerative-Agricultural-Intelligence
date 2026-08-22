/**
 * AgriN — Regenerative Agricultural Intelligence Platform
 * Copyright (c) 2026 Ujjwal Kumar Bhowmick
 * Developer: Ujjwal Kumar Bhowmick
 * Email: ujjwalkumarbhowmick30@gmail.com
 */

import React, { useState } from 'react';
import { LANGUAGES } from './data/mockAgriData';
import GisOverview from './components/GisOverview';
import CropPlanner from './components/CropPlanner';
import DiseaseDiagnostic from './components/DiseaseDiagnostic';
import BricsDataHub from './components/BricsDataHub';
import { 
  Globe2, 
  Sprout, 
  Bug, 
  Map, 
  Code2, 
  Sun, 
  Moon, 
  Sparkles, 
  ShieldCheck,
  Github,
  ExternalLink
} from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('gis'); // gis | planner | diagnostic | hub
  const [currentLang, setCurrentLang] = useState('EN');
  const [darkMode, setDarkMode] = useState(true);

  return (
    <div className={`min-h-screen ${darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-100 text-slate-900'} transition-colors duration-300 flex flex-col`}>
      
      {/* Top Header Bar */}
      <header className="sticky top-0 z-50 glass-panel border-b border-slate-800 bg-slate-950/80 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 flex flex-col sm:flex-row items-center justify-between gap-4">
          
          {/* Logo & Title */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-emerald-600 to-amber-500 p-0.5 shadow-lg shadow-emerald-950">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center text-emerald-400">
                <Sprout className="w-6 h-6 animate-pulse" />
              </div>
            </div>

            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-extrabold text-lg sm:text-xl tracking-tight text-white font-sans">
                  AgriN <span className="text-emerald-400 font-normal">Intelligence</span>
                </h1>
                <span className="px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 font-bold text-[10px] border border-amber-500/30 uppercase tracking-wider">
                  BRICS AgriN Initiative
                </span>
              </div>
              <p className="text-[11px] text-slate-400 hidden sm:block">
                Regenerative Agricultural Intelligence & Digital Public Good (DPG) Network
              </p>
            </div>
          </div>

          {/* Right Actions: Language Selector & Theme Toggle */}
          <div className="flex items-center gap-3">
            
            {/* Language Dropdown Selector */}
            <div className="flex items-center gap-1.5 bg-slate-900 px-3 py-1.5 rounded-xl border border-slate-800 text-xs">
              <Globe2 className="w-4 h-4 text-emerald-400 shrink-0" />
              <select
                value={currentLang}
                onChange={(e) => setCurrentLang(e.target.value)}
                className="bg-transparent text-white font-medium focus:outline-none cursor-pointer"
              >
                {LANGUAGES.map((lang) => (
                  <option key={lang.code} value={lang.code} className="bg-slate-900 text-white">
                    {lang.flag || ''} {lang.label} ({lang.code})
                  </option>
                ))}
              </select>
            </div>

            {/* Dark/Light Mode Switcher */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className="p-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition-all"
              title="Toggle Dark/Light theme"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>

          </div>

        </div>

        {/* Tab Navigation Bar */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-800/60 pt-2 pb-1 overflow-x-auto">
          <nav className="flex space-x-2 sm:space-x-4 min-w-max">
            <button
              onClick={() => setActiveTab('gis')}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all ${
                activeTab === 'gis'
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-950/60 ring-1 ring-emerald-400/40'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
              }`}
            >
              <Map className="w-4 h-4" /> 🛰️ Satellite GIS & AI Advisories
            </button>

            <button
              onClick={() => setActiveTab('planner')}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all ${
                activeTab === 'planner'
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-950/60 ring-1 ring-emerald-400/40'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
              }`}
            >
              <Sprout className="w-4 h-4" /> 🌱 Regenerative Crop & Carbon Planner
            </button>

            <button
              onClick={() => setActiveTab('diagnostic')}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all ${
                activeTab === 'diagnostic'
                  ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-950/60 ring-1 ring-emerald-400/40'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
              }`}
            >
              <Bug className="w-4 h-4" /> 📸 AI Crop Disease Vision Diagnostic
            </button>

            <button
              onClick={() => setActiveTab('hub')}
              className={`px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm flex items-center gap-2 transition-all ${
                activeTab === 'hub'
                  ? 'bg-amber-600 text-white shadow-lg shadow-amber-950/60 ring-1 ring-amber-400/40'
                  : 'text-slate-400 hover:text-white hover:bg-slate-900/60'
              }`}
            >
              <Code2 className="w-4 h-4" /> 🌐 BRICS DPG Open Data & API Exchange
            </button>
          </nav>
        </div>
      </header>

      {/* Main View Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {activeTab === 'gis' && <GisOverview currentLang={currentLang} />}
        {activeTab === 'planner' && <CropPlanner />}
        {activeTab === 'diagnostic' && <DiseaseDiagnostic />}
        {activeTab === 'hub' && <BricsDataHub />}
      </main>

      {/* Footer */}
      <footer className="glass-panel border-t border-slate-800 py-6 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>AgriN Platform — Track 4: BRICS Regenerative Agricultural Intelligence</span>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-slate-300 font-medium">Copyright © 2026 <strong>Ujjwal Kumar Bhowmick</strong> (<a href="mailto:ujjwalkumarbhowmick30@gmail.com" className="text-emerald-400 hover:underline">ujjwalkumarbhowmick30@gmail.com</a>)</span>
            <span>•</span>
            <span className="text-amber-400 font-mono">Open DPG Standard</span>
          </div>
        </div>
      </footer>

    </div>
  );
}
