/**
 * AgriN — Regenerative Agricultural Intelligence Platform
 * Copyright (c) 2026 Ujjwal Kumar Bhowmick
 * Developer: Ujjwal Kumar Bhowmick
 * Email: ujjwalkumarbhowmick30@gmail.com
 */

import React, { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import { 
  CloudSun, 
  Droplets, 
  Leaf, 
  AlertTriangle, 
  CheckCircle2, 
  Sparkles, 
  Layers, 
  Globe2, 
  TrendingUp, 
  MapPin,
  RefreshCw,
  Sun,
  Wind
} from 'lucide-react';
import { REGIONAL_FARM_LOCATIONS, AI_ADVISORIES } from '../data/mockAgriData';
import L from 'leaflet';

// Custom Map Marker Icon
const createCustomIcon = (ndvi) => {
  const color = ndvi > 0.75 ? '#22c55e' : ndvi > 0.65 ? '#eab308' : '#ef4444';
  return L.divIcon({
    className: 'custom-leaflet-marker',
    html: `
      <div style="
        background-color: ${color};
        width: 24px;
        height: 24px;
        border-radius: 50%;
        border: 3px solid white;
        box-shadow: 0 0 15px ${color};
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-weight: bold;
        font-size: 10px;
      ">
        🌿
      </div>
    `,
    iconSize: [24, 24],
    iconAnchor: [12, 12]
  });
};

export default function GisOverview({ currentLang }) {
  const [selectedFarm, setSelectedFarm] = useState(REGIONAL_FARM_LOCATIONS[0]);
  const [activeLayer, setActiveLayer] = useState('ndvi'); // ndvi | moisture | weather
  const [isRefreshing, setIsRefreshing] = useState(false);

  const advisories = AI_ADVISORIES[currentLang] || AI_ADVISORIES.EN;

  const handleRefreshData = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setIsRefreshing(false);
    }, 1200);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Quick Metrics */}
      <div className="relative rounded-2xl overflow-hidden glass-panel p-6 sm:p-8 border border-emerald-500/20">
        <div className="absolute -right-10 -bottom-10 opacity-20 pointer-events-none">
          <Globe2 className="w-96 h-96 text-emerald-400 animate-pulse" />
        </div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-8 space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              Real-Time AI Agro-Intelligence Feed
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              BRICS AgriN Satellite & Agro-Advisory Network
            </h2>
            <p className="text-slate-300 text-sm max-w-2xl leading-relaxed">
              Delivering hyper-local soil moisture, vegetation index (NDVI), and regenerative micro-climate advisories powered by Sentinel-2 Earth Observation & open AI models across BRICS partner nodes.
            </p>
          </div>

          <div className="lg:col-span-4 flex flex-col sm:flex-row lg:flex-col gap-3">
            <button
              onClick={handleRefreshData}
              disabled={isRefreshing}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-medium shadow-lg shadow-emerald-900/40 transition-all active:scale-95"
            >
              <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
              {isRefreshing ? 'Syncing Satellite Stream...' : 'Refresh Live Satellite Feed'}
            </button>

            <div className="flex items-center justify-between px-4 py-2.5 rounded-xl bg-slate-900/80 border border-slate-800 text-xs text-slate-400">
              <span>Sentinel-2 Refresh: <strong className="text-emerald-400">Live (10m Resolution)</strong></span>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: GIS Map & Advisory Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Left Column: Leaflet GIS Satellite Map */}
        <div className="lg:col-span-7 flex flex-col space-y-4">
          <div className="glass-panel p-4 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-emerald-400" />
              <span className="font-semibold text-white text-sm">GIS Layer Filter:</span>
            </div>

            <div className="flex items-center gap-1.5 bg-slate-900/90 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setActiveLayer('ndvi')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeLayer === 'ndvi' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                }`}
              >
                🌿 NDVI Index
              </button>
              <button
                onClick={() => setActiveLayer('moisture')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeLayer === 'moisture' ? 'bg-blue-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                }`}
              >
                💧 Soil Moisture
              </button>
              <button
                onClick={() => setActiveLayer('weather')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                  activeLayer === 'weather' ? 'bg-amber-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
                }`}
              >
                ☀️ Climate Radar
              </button>
            </div>
          </div>

          {/* Interactive Map Box */}
          <div className="glass-panel p-2 rounded-2xl border border-slate-800 h-[460px] relative overflow-hidden shadow-2xl">
            <MapContainer
              center={[selectedFarm.lat, selectedFarm.lng]}
              zoom={5}
              scrollWheelZoom={false}
              className="w-full h-full rounded-xl"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url={
                  activeLayer === 'ndvi'
                    ? 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'
                    : 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png'
                }
              />

              {REGIONAL_FARM_LOCATIONS.map((farm) => (
                <React.Fragment key={farm.id}>
                  <Marker
                    position={[farm.lat, farm.lng]}
                    icon={createCustomIcon(farm.ndvi)}
                    eventHandlers={{
                      click: () => setSelectedFarm(farm)
                    }}
                  >
                    <Popup>
                      <div className="p-1 space-y-2">
                        <div className="flex items-center gap-1.5 text-emerald-400 font-bold text-sm">
                          <MapPin className="w-4 h-4" /> {farm.name}
                        </div>
                        <p className="text-xs text-slate-300">Country: {farm.country}</p>
                        <div className="grid grid-cols-2 gap-2 text-xs pt-1">
                          <div className="bg-slate-900 p-1.5 rounded text-emerald-400">
                            NDVI: <strong>{farm.ndvi}</strong>
                          </div>
                          <div className="bg-slate-900 p-1.5 rounded text-blue-400">
                            Moisture: <strong>{farm.moisture}</strong>
                          </div>
                        </div>
                      </div>
                    </Popup>
                  </Marker>
                  {/* Heatmap Ring simulation around selected farm */}
                  <Circle
                    center={[farm.lat, farm.lng]}
                    radius={150000}
                    pathOptions={{
                      color: farm.id === selectedFarm.id ? '#22c55e' : '#3b82f6',
                      fillColor: farm.id === selectedFarm.id ? '#22c55e' : '#3b82f6',
                      fillOpacity: farm.id === selectedFarm.id ? 0.25 : 0.1,
                      weight: farm.id === selectedFarm.id ? 2 : 1
                    }}
                  />
                </React.Fragment>
              ))}
            </MapContainer>

            {/* Farm Selector Bar overlaid on Map */}
            <div className="absolute bottom-4 left-4 right-4 z-[400] glass-panel p-3 rounded-xl border border-slate-700/80 flex items-center gap-2 overflow-x-auto">
              <span className="text-xs text-slate-400 font-semibold uppercase tracking-wider shrink-0">
                Select Zone:
              </span>
              {REGIONAL_FARM_LOCATIONS.map((farm) => (
                <button
                  key={farm.id}
                  onClick={() => setSelectedFarm(farm)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium shrink-0 transition-all ${
                    selectedFarm.id === farm.id
                      ? 'bg-emerald-600 text-white ring-2 ring-emerald-400 shadow-lg'
                      : 'bg-slate-900/90 text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  {farm.country} — {farm.name.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Selected Farm Telemetry & Localized AI Advisories */}
        <div className="lg:col-span-5 flex flex-col space-y-6">
          
          {/* Farm Telemetry Card */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <h3 className="font-bold text-white text-base flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-400" />
                  {selectedFarm.name}
                </h3>
                <span className="text-xs text-slate-400">{selectedFarm.country} • AgriN Sensor Cluster #04</span>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold border border-emerald-500/30">
                Optimal Agro-Status
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800/80 space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <Leaf className="w-3.5 h-3.5 text-emerald-400" /> NDVI Canopy Score
                </div>
                <div className="text-xl font-extrabold text-emerald-400">{selectedFarm.ndvi}</div>
                <div className="text-[10px] text-slate-500">Target: &gt;0.70 (Regenerative)</div>
              </div>

              <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800/80 space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <Droplets className="w-3.5 h-3.5 text-blue-400" /> Volumetric Moisture
                </div>
                <div className="text-xl font-extrabold text-blue-400">{selectedFarm.moisture}</div>
                <div className="text-[10px] text-slate-500">Root zone depth: 0-30cm</div>
              </div>

              <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800/80 space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <Sun className="w-3.5 h-3.5 text-amber-400" /> Ambient Temp
                </div>
                <div className="text-xl font-extrabold text-amber-300">{selectedFarm.temp}</div>
                <div className="text-[10px] text-slate-500">Micro-climate sensor</div>
              </div>

              <div className="bg-slate-900/90 p-3 rounded-xl border border-slate-800/80 space-y-1">
                <div className="flex items-center gap-1.5 text-xs text-slate-400">
                  <TrendingUp className="w-3.5 h-3.5 text-purple-400" /> Soil pH Level
                </div>
                <div className="text-xl font-extrabold text-purple-300">{selectedFarm.ph}</div>
                <div className="text-[10px] text-slate-500">{selectedFarm.nitrogen}</div>
              </div>
            </div>
          </div>

          {/* AI Daily Advisory Stream */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4 flex-1">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                AI Regenerative Agro-Advisories
              </h3>
              <span className="text-xs text-slate-400">Lang: {currentLang}</span>
            </div>

            <div className="space-y-3 max-h-[290px] overflow-y-auto pr-1">
              {advisories.map((advisory) => (
                <div
                  key={advisory.id}
                  className={`p-3.5 rounded-xl border transition-all space-y-2 ${
                    advisory.severity === 'danger'
                      ? 'bg-rose-950/30 border-rose-800/40 text-rose-200'
                      : advisory.severity === 'warning'
                      ? 'bg-amber-950/30 border-amber-800/40 text-amber-200'
                      : 'bg-emerald-950/30 border-emerald-800/40 text-emerald-200'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs flex items-center gap-1.5">
                      {advisory.severity === 'danger' && <AlertTriangle className="w-3.5 h-3.5 text-rose-400" />}
                      {advisory.severity === 'warning' && <CloudSun className="w-3.5 h-3.5 text-amber-400" />}
                      {advisory.severity === 'success' && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                      {advisory.title}
                    </span>
                    <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-900/60 border border-slate-700 text-slate-400 uppercase">
                      {advisory.type}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {advisory.text}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>
    </div>
  );
}
