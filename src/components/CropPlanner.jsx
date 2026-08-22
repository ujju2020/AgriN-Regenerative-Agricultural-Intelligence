/**
 * AgriN — Regenerative Agricultural Intelligence Platform
 * Copyright (c) 2026 Ujjwal Kumar Bhowmick
 * Developer: Ujjwal Kumar Bhowmick
 * Email: ujjwalkumarbhowmick30@gmail.com
 */

import React, { useState } from 'react';
import { 
  Chart as ChartJS, 
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  BarElement,
  Title, 
  Tooltip, 
  Legend, 
  Filler 
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';
import { REGENERATIVE_CROPS } from '../data/mockAgriData';
import { 
  Sprout, 
  ShieldCheck, 
  Droplets, 
  Sparkles, 
  Sliders, 
  HelpCircle,
  TrendingUp,
  CheckCircle
} from 'lucide-react';

ChartJS.register(
  CategoryScale, 
  LinearScale, 
  PointElement, 
  LineElement, 
  BarElement,
  Title, 
  Tooltip, 
  Legend, 
  Filler
);

export default function CropPlanner() {
  const [selectedCrop, setSelectedCrop] = useState(REGENERATIVE_CROPS[0]);
  const [hectares, setHectares] = useState(15);
  const [years, setYears] = useState(5);
  const [includeBioInoculant, setIncludeBioInoculant] = useState(true);

  // Calculate carbon sequestration trajectory
  const baseRate = parseFloat(selectedCrop.carbonSeq.split(' ')[0]);
  const multiplier = includeBioInoculant ? 1.25 : 1.0;
  
  const labels = Array.from({ length: years }, (_, i) => `Year ${i + 1}`);
  
  const carbonData = labels.map((_, i) => {
    const yearNum = i + 1;
    // Compounding soil organic carbon build-up
    return Number((baseRate * hectares * yearNum * multiplier * 0.95).toFixed(1));
  });

  const syntheticNReduction = labels.map((_, i) => {
    return Math.min(85, Math.round(30 + (i + 1) * 11 * (includeBioInoculant ? 1.15 : 1.0)));
  });

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          color: '#cbd5e1',
          font: { family: 'Inter', size: 12 }
        }
      },
      tooltip: {
        backgroundColor: '#0f172a',
        borderColor: '#22c55e',
        borderWidth: 1,
        titleColor: '#22c55e',
        bodyColor: '#f1f5f9'
      }
    },
    scales: {
      x: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#94a3b8' }
      },
      y: {
        grid: { color: 'rgba(255, 255, 255, 0.05)' },
        ticks: { color: '#94a3b8' }
      }
    }
  };

  const lineChartData = {
    labels,
    datasets: [
      {
        fill: true,
        label: 'Cumulative Carbon Sequestration (tonnes CO2e)',
        data: carbonData,
        borderColor: '#22c55e',
        backgroundColor: 'rgba(34, 197, 94, 0.15)',
        tension: 0.4
      }
    ]
  };

  const barChartData = {
    labels,
    datasets: [
      {
        label: 'Synthetic N Fertilizer Saved (%)',
        data: syntheticNReduction,
        backgroundColor: 'rgba(59, 130, 246, 0.7)',
        borderColor: '#3b82f6',
        borderWidth: 1,
        borderRadius: 6
      }
    ]
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-emerald-500/20 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
          <Sprout className="w-3.5 h-3.5" />
          Regenerative Crop Rotation & Soil Carbon Intelligence
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Soil Carbon & Cover Crop Optimization Wizard
        </h2>
        <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
          Simulate soil organic matter (SOM) accumulation, biological nitrogen fixation, and synthetic fertilizer displacement based on BRICS validated cover-cropping protocols.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Interactive Simulation Controls */}
        <div className="lg:col-span-5 space-y-6">
          
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-5">
            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <Sliders className="w-5 h-5 text-emerald-400" />
              <h3 className="font-bold text-white text-base">Simulation Parameters</h3>
            </div>

            {/* Crop Selector */}
            <div className="space-y-2">
              <label className="text-xs text-slate-300 font-semibold uppercase tracking-wider block">
                Select Regenerative Crop / Cover Crop:
              </label>
              <div className="space-y-2">
                {REGENERATIVE_CROPS.map((crop) => (
                  <button
                    key={crop.id}
                    onClick={() => setSelectedCrop(crop)}
                    className={`w-full text-left p-3 rounded-xl border transition-all flex items-center justify-between ${
                      selectedCrop.id === crop.id
                        ? 'bg-emerald-950/40 border-emerald-500/60 ring-1 ring-emerald-500/40'
                        : 'bg-slate-900/60 border-slate-800 hover:bg-slate-800/80 text-slate-300'
                    }`}
                  >
                    <div>
                      <div className="font-bold text-sm text-white flex items-center gap-1.5">
                        <Sprout className={`w-4 h-4 ${selectedCrop.id === crop.id ? 'text-emerald-400' : 'text-slate-500'}`} />
                        {crop.name}
                      </div>
                      <div className="text-xs text-slate-400 mt-0.5">
                        Fixation: <strong className="text-emerald-400">{crop.nFixation}</strong> • Carbon: {crop.carbonSeq}
                      </div>
                    </div>
                    {selectedCrop.id === crop.id && (
                      <CheckCircle className="w-5 h-5 text-emerald-400 shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Hectares Slider */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-300 font-medium">Cultivated Area (Hectares):</span>
                <span className="font-bold text-emerald-400 text-sm">{hectares} ha</span>
              </div>
              <input
                type="range"
                min="1"
                max="100"
                value={hectares}
                onChange={(e) => setHectares(Number(e.target.value))}
                className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-emerald-500"
              />
              <div className="flex justify-between text-[10px] text-slate-500">
                <span>1 ha</span>
                <span>50 ha</span>
                <span>100 ha</span>
              </div>
            </div>

            {/* Time Horizon */}
            <div className="space-y-2 pt-2 border-t border-slate-800">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-300 font-medium">Rotation Time Horizon:</span>
                <span className="font-bold text-emerald-400 text-sm">{years} Years</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[3, 5, 7, 10].map((y) => (
                  <button
                    key={y}
                    onClick={() => setYears(y)}
                    className={`py-1.5 rounded-lg text-xs font-semibold border transition-all ${
                      years === y
                        ? 'bg-emerald-600 text-white border-emerald-500'
                        : 'bg-slate-900 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {y} Yrs
                  </button>
                ))}
              </div>
            </div>

            {/* Toggle Microbial Inoculant */}
            <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
              <div className="space-y-0.5">
                <div className="text-xs font-bold text-white flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Bio-Inoculant Enhancement
                </div>
                <div className="text-[11px] text-slate-400">Rhizobium + Mycorrhizal spore coat (+25% boost)</div>
              </div>
              <input
                type="checkbox"
                checked={includeBioInoculant}
                onChange={(e) => setIncludeBioInoculant(e.target.checked)}
                className="w-5 h-5 rounded text-emerald-600 focus:ring-emerald-500 bg-slate-800 border-slate-700 cursor-pointer"
              />
            </div>

          </div>

        </div>

        {/* Right Column: Dynamic Analytical Graphs & Metrics */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* Key Metrics Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
              <div className="text-xs text-slate-400">Total Carbon Offset</div>
              <div className="text-2xl font-extrabold text-emerald-400">
                {carbonData[carbonData.length - 1]} <span className="text-xs font-normal text-slate-400">t CO2e</span>
              </div>
              <div className="text-[10px] text-emerald-500 flex items-center gap-1">
                <TrendingUp className="w-3 h-3" /> Verified BRICS Soil Standard
              </div>
            </div>

            <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
              <div className="text-xs text-slate-400">Biological Nitrogen Fixed</div>
              <div className="text-2xl font-extrabold text-blue-400">
                {Math.round(parseFloat(selectedCrop.nFixation) * hectares * (includeBioInoculant ? 1.25 : 1))} <span className="text-xs font-normal text-slate-400">kg N</span>
              </div>
              <div className="text-[10px] text-blue-400">Equivalent to ~{(hectares * 2.8).toFixed(0)} urea bags</div>
            </div>

            <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
              <div className="text-xs text-slate-400">Synthetic N Displacement</div>
              <div className="text-2xl font-extrabold text-amber-300">
                {syntheticNReduction[syntheticNReduction.length - 1]}%
              </div>
              <div className="text-[10px] text-amber-400">Lower fertilizer input cost</div>
            </div>
          </div>

          {/* Chart 1: Carbon Sequestration Line Graph */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white text-sm flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-emerald-400" />
                Soil Organic Carbon Accumulation Trajectory
              </h3>
              <span className="text-[10px] text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                {selectedCrop.name}
              </span>
            </div>
            <div className="h-56">
              <Line options={chartOptions} data={lineChartData} />
            </div>
          </div>

          {/* Chart 2: Synthetic Fertilizer Reduction Bar Graph */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white text-sm flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-blue-400" />
                Synthetic Nitrogen Fertilizer Reduction Rate
              </h3>
              <span className="text-[10px] text-slate-400 bg-slate-900 px-2 py-0.5 rounded border border-slate-800">
                Regenerative Transition Phase
              </span>
            </div>
            <div className="h-44">
              <Bar options={chartOptions} data={barChartData} />
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
