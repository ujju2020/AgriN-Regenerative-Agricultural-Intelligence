/**
 * AgriN — Regenerative Agricultural Intelligence Platform
 * Copyright (c) 2026 Ujjwal Kumar Bhowmick
 * Developer: Ujjwal Kumar Bhowmick
 * Email: ujjwalkumarbhowmick30@gmail.com
 */

import React, { useState } from 'react';
import { BRICS_COUNTRIES, BRICS_DATASETS, BRICS_API_SPEC } from '../data/mockAgriData';
import { 
  Globe2, 
  Code2, 
  Database, 
  Download, 
  Copy, 
  Check, 
  Play, 
  Layers, 
  Share2, 
  ExternalLink, 
  ShieldCheck,
  Cpu
} from 'lucide-react';

export default function BricsDataHub() {
  const [selectedCountry, setSelectedCountry] = useState(BRICS_COUNTRIES[0]);
  const [isExecutingApi, setIsExecutingApi] = useState(false);
  const [apiResponse, setApiResponse] = useState(BRICS_API_SPEC.sampleResponse);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState('api'); // api | datasets

  const handleTestApi = () => {
    setIsExecutingApi(true);
    setTimeout(() => {
      setIsExecutingApi(false);
      setApiResponse({
        ...BRICS_API_SPEC.sampleResponse,
        timestamp: new Date().toISOString(),
        agri_node: `BRICS-AgriN-${selectedCountry.name}-Hub`,
        country_code: selectedCountry.id,
        projected_carbon_sequestration_tCO2e: (3.8 + Math.random() * 1.5).toFixed(2),
        regenerative_score: Math.floor(88 + Math.random() * 10)
      });
    }, 900);
  };

  const handleCopyJson = () => {
    navigator.clipboard.writeText(JSON.stringify(apiResponse, null, 2));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-emerald-500/20 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-semibold uppercase tracking-wider">
          <Globe2 className="w-3.5 h-3.5" />
          BRICS Digital Public Good (DPG) & Open Data Exchange
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Cross-Border Agricultural Data & Open AI Model Sharing
        </h2>
        <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
          Inspired by the BRICS AgriN initiative. An open digital infrastructure allowing member nations to query standardized agro-meteorological APIs, share machine learning model weights, and collaborate on climate-resilient food security.
        </p>
      </div>

      {/* BRICS Member Node Selector */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-xs text-slate-300 font-semibold uppercase tracking-wider flex items-center gap-1.5">
            <Share2 className="w-4 h-4 text-amber-400" />
            Select Active BRICS Regional AgriN Node:
          </span>
          <span className="text-[10px] text-emerald-400 font-mono">
            Interoperable Protocol v1.4 • Open License
          </span>
        </div>

        <div className="grid grid-cols-3 sm:grid-cols-5 lg:grid-cols-9 gap-2.5">
          {BRICS_COUNTRIES.map((country) => (
            <button
              key={country.id}
              onClick={() => setSelectedCountry(country)}
              className={`p-2.5 rounded-xl border text-center transition-all flex flex-col items-center gap-1 ${
                selectedCountry.id === country.id
                  ? 'bg-amber-950/40 border-amber-500 ring-2 ring-amber-500/30 text-white shadow-lg'
                  : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white hover:bg-slate-800'
              }`}
            >
              <span className="text-2xl">{country.flag}</span>
              <span className="text-xs font-bold">{country.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex items-center gap-3 border-b border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('api')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'api'
              ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-900/30'
              : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          <Code2 className="w-4 h-4" /> Live Interoperable API Tester
        </button>
        <button
          onClick={() => setActiveTab('datasets')}
          className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
            activeTab === 'datasets'
              ? 'bg-amber-600 text-white shadow-lg shadow-amber-900/30'
              : 'bg-slate-900 text-slate-400 hover:text-white'
          }`}
        >
          <Database className="w-4 h-4" /> Shared Open Datasets & Model Weights ({BRICS_DATASETS.length})
        </button>
      </div>

      {/* Tab 1: Live API Tester */}
      {activeTab === 'api' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Left Column: API Request Spec */}
          <div className="lg:col-span-5 space-y-4">
            <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="font-bold text-white text-sm flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-emerald-400" /> Endpoint Payload Config
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-400 font-mono text-[10px] font-bold">
                  POST
                </span>
              </div>

              <div className="space-y-2">
                <div className="text-xs text-slate-400 font-mono bg-slate-900 p-2.5 rounded-lg border border-slate-800 break-all">
                  {BRICS_API_SPEC.endpoint}
                </div>
              </div>

              <div className="space-y-2">
                <span className="text-xs text-slate-300 font-semibold uppercase tracking-wider block">
                  JSON Request Payload ({selectedCountry.name} Node):
                </span>
                <pre className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-[11px] font-mono text-emerald-400 overflow-x-auto max-h-64">
{JSON.stringify({
  ...BRICS_API_SPEC.sampleRequest,
  country_code: selectedCountry.id,
  target_region: selectedCountry.region
}, null, 2)}
                </pre>
              </div>

              <button
                onClick={handleTestApi}
                disabled={isExecutingApi}
                className="w-full py-3 rounded-xl bg-amber-600 hover:bg-amber-500 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-lg shadow-amber-900/40 transition-all active:scale-95"
              >
                <Play className={`w-4 h-4 ${isExecutingApi ? 'animate-spin' : ''}`} />
                {isExecutingApi ? 'Executing API Request...' : `Execute Request to ${selectedCountry.name} Node`}
              </button>
            </div>
          </div>

          {/* Right Column: Live API Response Viewer */}
          <div className="lg:col-span-7 space-y-4">
            <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="font-bold text-white text-sm flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-amber-400" /> Live Response Payload (JSON-LD Format)
                </span>
                <button
                  onClick={handleCopyJson}
                  className="px-3 py-1 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-700 text-xs text-slate-300 flex items-center gap-1.5 transition-all"
                >
                  {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? 'Copied Payload!' : 'Copy JSON'}
                </button>
              </div>

              <pre className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs font-mono text-amber-300 overflow-x-auto max-h-[380px] leading-relaxed">
{JSON.stringify(apiResponse, null, 2)}
              </pre>

              <div className="p-3.5 rounded-xl bg-emerald-950/20 border border-emerald-500/20 flex items-center gap-3 text-xs text-emerald-200">
                <ShieldCheck className="w-5 h-5 text-emerald-400 shrink-0" />
                <span>
                  <strong>Digital Public Good Compliant:</strong> Adheres to BRICS Open Agricultural Data Standard & UN Sustainable Development Goal (SDG 2: Zero Hunger).
                </span>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* Tab 2: Shared Open Datasets */}
      {activeTab === 'datasets' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {BRICS_DATASETS.map((ds) => (
            <div key={ds.id} className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3 hover:border-amber-500/40 transition-all">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="px-2 py-0.5 rounded bg-amber-500/10 text-amber-400 font-mono text-[10px] font-bold border border-amber-500/20">
                    {ds.format}
                  </span>
                  <h3 className="font-bold text-white text-base mt-1.5">{ds.title}</h3>
                </div>
                <button className="p-2 rounded-xl bg-slate-900 hover:bg-amber-600 hover:text-white border border-slate-700 text-slate-400 transition-all shrink-0">
                  <Download className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-800 text-xs text-slate-400">
                <div>Dataset Size: <strong className="text-white block">{ds.size}</strong></div>
                <div>Frequency: <strong className="text-white block">{ds.updates}</strong></div>
                <div>License: <strong className="text-emerald-400 block truncate">{ds.license}</strong></div>
              </div>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
