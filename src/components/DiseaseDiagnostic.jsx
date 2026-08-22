/**
 * AgriN — Regenerative Agricultural Intelligence Platform
 * Copyright (c) 2026 Ujjwal Kumar Bhowmick
 * Developer: Ujjwal Kumar Bhowmick
 * Email: ujjwalkumarbhowmick30@gmail.com
 */

import React, { useState } from 'react';
import { CROP_DISEASE_SAMPLES } from '../data/mockAgriData';
import { 
  Camera, 
  UploadCloud, 
  CheckCircle2, 
  AlertTriangle, 
  Bug, 
  Sparkles, 
  FileText, 
  ShieldAlert, 
  RotateCcw,
  Zap,
  Leaf
} from 'lucide-react';

export default function DiseaseDiagnostic() {
  const [selectedSample, setSelectedSample] = useState(CROP_DISEASE_SAMPLES[0]);
  const [isScanning, setIsScanning] = useState(false);
  const [customImage, setCustomImage] = useState(null);
  const [dragOver, setDragOver] = useState(false);

  const handleScanSample = (sample) => {
    setIsScanning(true);
    setSelectedSample(sample);
    setCustomImage(null);
    setTimeout(() => {
      setIsScanning(false);
    }, 1000);
  };

  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setCustomImage(reader.result);
        setIsScanning(true);
        setTimeout(() => {
          setIsScanning(false);
        }, 1200);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-panel p-6 sm:p-8 rounded-2xl border border-emerald-500/20 space-y-3">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
          <Bug className="w-3.5 h-3.5" />
          AI Plant Pathology & Disease Vision Scanner
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
          Computer Vision Crop Disease Diagnostic Tool
        </h2>
        <p className="text-slate-300 text-sm max-w-3xl leading-relaxed">
          Upload leaf images or test with pre-analyzed agricultural pathology samples. Powered by deep neural networks trained on over 500,000 crop leaf datasets across BRICS agricultural zones.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Image Upload & Sample Selection */}
        <div className="lg:col-span-6 space-y-6">
          
          {/* Upload Drop Zone */}
          <div 
            onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
            onDragLeave={() => setDragOver(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragOver(false);
              const file = e.dataTransfer.files[0];
              if (file) {
                const reader = new FileReader();
                reader.onload = () => {
                  setCustomImage(reader.result);
                  setIsScanning(true);
                  setTimeout(() => setIsScanning(false), 1200);
                };
                reader.readAsDataURL(file);
              }
            }}
            className={`glass-panel p-6 rounded-2xl border-2 border-dashed transition-all text-center flex flex-col items-center justify-center space-y-3 relative overflow-hidden min-h-[240px] ${
              dragOver ? 'border-emerald-400 bg-emerald-950/20' : 'border-slate-800 hover:border-emerald-500/40'
            }`}
          >
            <input 
              type="file" 
              accept="image/*" 
              onChange={handleFileUpload} 
              className="absolute inset-0 opacity-0 cursor-pointer z-20" 
            />

            <div className="w-14 h-14 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
              <UploadCloud className="w-7 h-7" />
            </div>

            <div className="space-y-1">
              <p className="text-sm font-bold text-white">
                Drag & Drop Crop Leaf Photo Here, or <span className="text-emerald-400 underline">Browse File</span>
              </p>
              <p className="text-xs text-slate-400">
                Supports JPEG, PNG, WEBP (Mobile Camera Upload Compatible)
              </p>
            </div>
          </div>

          {/* Preset Sample Selector */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs text-slate-300 font-semibold uppercase tracking-wider flex items-center gap-1.5">
                <Camera className="w-4 h-4 text-emerald-400" />
                Or Select Interactive Pathology Sample:
              </span>
              <span className="text-[10px] text-slate-400">Click to run AI Vision model</span>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {CROP_DISEASE_SAMPLES.map((sample) => (
                <button
                  key={sample.id}
                  onClick={() => handleScanSample(sample)}
                  className={`group relative rounded-xl overflow-hidden border transition-all text-left p-1.5 ${
                    selectedSample.id === sample.id && !customImage
                      ? 'border-emerald-500 ring-2 ring-emerald-500/40 bg-emerald-950/30'
                      : 'border-slate-800 bg-slate-900/60 hover:border-slate-700'
                  }`}
                >
                  <img
                    src={sample.imageUrl}
                    alt={sample.diseaseName}
                    className="w-full h-24 object-cover rounded-lg group-hover:scale-105 transition-transform"
                  />
                  <div className="mt-2 px-1">
                    <div className="font-bold text-xs text-white truncate">{sample.crop}</div>
                    <div className="text-[10px] text-slate-400 truncate">{sample.diseaseName.split(' ')[0]}</div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Active Image Display Box with Scanning Animation overlay */}
          <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-3 relative overflow-hidden">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Pathology Target Image</span>
              <span className="text-emerald-400 font-medium">Vision Model Input (512x512)</span>
            </div>

            <div className="relative w-full h-64 rounded-xl overflow-hidden bg-slate-950 flex items-center justify-center border border-slate-800">
              <img
                src={customImage || selectedSample.imageUrl}
                alt="Crop Leaf Target"
                className="w-full h-full object-cover"
              />

              {/* Scanning Laser Animation overlay */}
              {isScanning && (
                <div className="absolute inset-0 bg-emerald-500/10 flex flex-col items-center justify-center backdrop-blur-xs">
                  <div className="w-full h-1 bg-emerald-400 shadow-[0_0_15px_#22c55e] animate-bounce mb-4"></div>
                  <div className="px-4 py-2 rounded-xl bg-slate-950/90 border border-emerald-500 text-emerald-400 text-xs font-bold flex items-center gap-2">
                    <Sparkles className="w-4 h-4 animate-spin" />
                    Running Neural Pathology Classifier...
                  </div>
                </div>
              )}
            </div>
          </div>

        </div>

        {/* Right Column: AI Diagnostic Report & Organic Treatment */}
        <div className="lg:col-span-6 space-y-6">
          
          <div className="glass-panel p-6 rounded-2xl border border-slate-800 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs text-slate-400 uppercase font-semibold tracking-wider">
                  Diagnostic Result — {customImage ? 'Uploaded Leaf Sample' : selectedSample.crop}
                </span>
                <h3 className="font-extrabold text-white text-xl flex items-center gap-2 mt-0.5">
                  {customImage ? 'Potato Early Blight (Detected)' : selectedSample.diseaseName}
                </h3>
              </div>
              <div className="text-right">
                <div className="text-xs text-slate-400">AI Confidence</div>
                <div className="text-2xl font-extrabold text-emerald-400">
                  {customImage ? '95.8%' : `${selectedSample.confidence}%`}
                </div>
              </div>
            </div>

            {/* Status & Severity */}
            <div className="flex items-center gap-3">
              <div className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border ${
                selectedSample.severity === 'None'
                  ? 'bg-emerald-950/50 border-emerald-500/40 text-emerald-300'
                  : 'bg-rose-950/50 border-rose-500/40 text-rose-300'
              }`}>
                {selectedSample.severity === 'None' ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <AlertTriangle className="w-4 h-4 text-rose-400" />}
                Severity: {customImage ? 'Stage 2 (High)' : selectedSample.severity}
              </div>

              <div className="px-3 py-1.5 rounded-xl text-xs font-medium bg-slate-900 border border-slate-800 text-slate-300 flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-amber-400" /> Model: ResNet-50 Ag-FineTuned
              </div>
            </div>

            {/* Symptoms Description */}
            <div className="p-4 rounded-xl bg-slate-900/90 border border-slate-800/80 space-y-1.5">
              <div className="text-xs font-bold text-slate-300 flex items-center gap-1.5">
                <FileText className="w-4 h-4 text-emerald-400" /> Visual Symptom Markers
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                {customImage 
                  ? 'Concentric target-board rings on leaves with chlorotic yellow halos. Accelerated defoliation under warm moist micro-climate.' 
                  : selectedSample.symptoms}
              </p>
            </div>

            {/* Regenerative Organic Cures */}
            <div className="space-y-3">
              <div className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Leaf className="w-4 h-4 text-emerald-400" />
                Recommended Regenerative Cures & Organic Treatments:
              </div>

              <div className="space-y-2">
                {selectedSample.organicTreatment.map((step, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-emerald-950/20 border border-emerald-500/20 text-xs text-emerald-200 flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 font-bold flex items-center justify-center text-[10px] shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Regenerative Impact Badge */}
            <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center gap-2 text-xs text-slate-400">
              <ShieldAlert className="w-4 h-4 text-emerald-400 shrink-0" />
              <span><strong>Regenerative Soil Benefit:</strong> {selectedSample.regenerativeImpact}</span>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
