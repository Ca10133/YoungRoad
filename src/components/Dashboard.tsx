import React, { useState } from 'react';
import { MAP_MARKERS } from '../data';
import { MapMarker } from '../types';
import { MapPin, Compass, Tent, Fuel, Utensils, Route, ArrowRight, Star } from 'lucide-react';

interface DashboardProps {
  onNavigate: (tab: string) => void;
}

export default function Dashboard({ onNavigate }: DashboardProps) {
  const [activeFilter, setActiveFilter] = useState<'all' | 'youngroad' | 'campismo' | 'combustivel' | 'parceiro'>('all');
  const [selectedMarker, setSelectedMarker] = useState<MapMarker | null>(MAP_MARKERS[0]);

  const filteredMarkers = activeFilter === 'all' 
    ? MAP_MARKERS 
    : MAP_MARKERS.filter(m => m.type === activeFilter);

  // Type-specific styles & icons
  const getMarkerStyle = (type: string, isSelected: boolean) => {
    let bg = 'bg-stone-500';
    let ring = 'ring-stone-400/50';
    if (type === 'youngroad') { bg = 'bg-amber-600'; ring = 'ring-amber-500/50'; }
    else if (type === 'campismo') { bg = 'bg-emerald-600'; ring = 'ring-emerald-500/50'; }
    else if (type === 'combustivel') { bg = 'bg-sky-600'; ring = 'ring-sky-500/50'; }
    else if (type === 'parceiro') { bg = 'bg-amber-900'; ring = 'ring-amber-800/50'; }

    return `w-5 h-5 rounded-full ${bg} cursor-pointer flex items-center justify-center border-2 border-white ring-4 ${ring} transition-all duration-300 transform ${isSelected ? 'scale-130 ring-8' : 'hover:scale-115'}`;
  };

  return (
    <div className="w-full bg-stone-50 text-stone-800">
      
      {/* 🚀 HERO SECTION (Image 2) */}
      <section 
        className="relative min-h-[640px] md:min-h-[720px] w-full flex items-center bg-cover bg-center text-white"
        style={{ 
          backgroundImage: `linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.55)), url('https://images.unsplash.com/photo-1533587878787-878787878787?auto=format&fit=crop&q=80&w=1920')`,
          backgroundPosition: '50% 65%'
        }}
      >
        <div className="absolute inset-0 bg-stone-900/10"></div>
        
        <div className="relative w-full max-w-7xl mx-auto px-6 sm:px-12 py-20 flex flex-col justify-center">
          <div className="max-w-2xl space-y-6">
            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight leading-[1.1] font-sans text-stone-50 animate-fade-in">
              A tua estrada. <br />
              <span className="text-white">A vossa história.</span>
            </h1>
            
            <p className="text-stone-100 text-base sm:text-lg font-medium leading-relaxed max-w-lg">
              Descobre a costa portuguesa ao teu ritmo. Prepara-te para a aventura de uma vida com a nossa frota de campervans.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-3">
              <button 
                onClick={() => onNavigate('alugar')}
                className="flex items-center justify-center gap-2 px-8 py-4 bg-primary hover:bg-primary-container text-white rounded-xl font-bold transition-all shadow-lg shadow-black/10 active:scale-98 cursor-pointer text-sm tracking-wide"
              >
                Quer Alugar?
                <ArrowRight className="w-4 h-4 text-white" />
              </button>
              
              <button 
                onClick={() => onNavigate('disponibilizar')}
                className="px-8 py-4 bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/40 text-white rounded-xl font-bold transition-all active:scale-98 cursor-pointer text-sm tracking-wide"
              >
                Quer Disponibilizar?
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 🗺️ INTERACTIVE MAP & EXPLORE SECTION (Image 2 bottom) */}
      <section className="max-w-7xl mx-auto px-6 sm:px-12 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Text and Filters */}
          <div className="lg:col-span-5 space-y-6">
            <span className="text-[11px] font-extrabold text-primary uppercase tracking-widest pl-1 font-display">EXPLORAR</span>
            
            <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-900 leading-tight font-display">
              Pontos de Interesse
            </h2>
            
            <p className="text-stone-500 text-sm sm:text-base leading-relaxed pl-1">
              Planeia a tua rota perfeita com o nosso mapa interativo. Encontra os melhores parques de campismo, pontos YoungRoad exclusivos e os nossos parceiros de confiança ao longo da costa.
            </p>

            {/* Filter buttons grid matching Image 2 */}
            <div className="grid grid-cols-2 gap-3 pt-4">
              <button
                onClick={() => setActiveFilter(activeFilter === 'youngroad' ? 'all' : 'youngroad')}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-left transition-all ${
                  activeFilter === 'youngroad'
                    ? 'bg-amber-500/10 border-amber-500 text-amber-900 font-bold'
                    : 'bg-white border-stone-200 text-stone-600 font-medium hover:bg-stone-100/50'
                }`}
              >
                <span className="w-3 h-3 rounded-full bg-amber-600 block shrink-0" />
                <span className="text-xs">Pontos YoungRoad</span>
              </button>

              <button
                onClick={() => setActiveFilter(activeFilter === 'campismo' ? 'all' : 'campismo')}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-left transition-all ${
                  activeFilter === 'campismo'
                    ? 'bg-emerald-500/10 border-emerald-500 text-emerald-900 font-bold'
                    : 'bg-white border-stone-200 text-stone-600 font-medium hover:bg-stone-100/50'
                }`}
              >
                <span className="w-3 h-3 rounded-full bg-emerald-600 block shrink-0" />
                <span className="text-xs">Campismo</span>
              </button>

              <button
                onClick={() => setActiveFilter(activeFilter === 'combustivel' ? 'all' : 'combustivel')}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-left transition-all ${
                  activeFilter === 'combustivel'
                    ? 'bg-sky-500/10 border-sky-500 text-sky-900 font-bold'
                    : 'bg-white border-stone-200 text-stone-600 font-medium hover:bg-stone-100/50'
                }`}
              >
                <span className="w-3 h-3 rounded-full bg-sky-600 block shrink-0" />
                <span className="text-xs">Postos de Combustível</span>
              </button>

              <button
                onClick={() => setActiveFilter(activeFilter === 'parceiro' ? 'all' : 'parceiro')}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl border text-left transition-all ${
                  activeFilter === 'parceiro'
                    ? 'bg-amber-900/10 border-amber-900 text-amber-955 font-bold'
                    : 'bg-white border-stone-200 text-stone-600 font-medium hover:bg-stone-100/50'
                }`}
              >
                <span className="w-3 h-3 rounded-full bg-amber-900 block shrink-0" />
                <span className="text-xs">Parceiros</span>
              </button>
            </div>

            {/* Selected Spot Details Display (Image 2 Bottom info card style) */}
            {selectedMarker && (
              <div className="p-5 bg-stone-100 border border-stone-200/65 rounded-2xl space-y-3 transition-all duration-300 transform translate-y-0 opacity-100">
                <div className="flex items-center gap-2">
                  <span className={`p-1.5 rounded-lg text-white ${
                    selectedMarker.type === 'youngroad' ? 'bg-amber-600' :
                    selectedMarker.type === 'campismo' ? 'bg-emerald-600' :
                    selectedMarker.type === 'combustivel' ? 'bg-sky-600' : 'bg-amber-900'
                  }`}>
                    {selectedMarker.type === 'youngroad' && <Compass className="w-4 h-4" />}
                    {selectedMarker.type === 'campismo' && <Tent className="w-4 h-4" />}
                    {selectedMarker.type === 'combustivel' && <Fuel className="w-4 h-4" />}
                    {selectedMarker.type === 'parceiro' && <Utensils className="w-4 h-4" />}
                  </span>
                  <div>
                    <h4 className="text-sm font-extrabold text-stone-900 font-sans">{selectedMarker.label}</h4>
                    <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest pl-0.5">{selectedMarker.type}</span>
                  </div>
                </div>
                <p className="text-stone-500 text-xs leading-normal pl-0.5">{selectedMarker.details}</p>
              </div>
            )}
          </div>

          {/* Right Vector Map container */}
          <div className="lg:col-span-7 flex flex-col items-center">
            <div className="relative w-full max-w-lg bg-stone-100 border border-stone-200/80 rounded-3xl p-6 shadow-md overflow-hidden aspect-[4/5] flex items-center justify-center">
              
              {/* Simulated Map SVG background of Portugal (coastal focus) */}
              <svg 
                className="w-full h-full max-h-[480px] max-w-[340px] text-stone-200 fill-current opacity-90 transition-all duration-500" 
                viewBox="0 0 100 120"
                id="portugal-svg-map"
              >
                {/* Coastal Line Contour of Portugal */}
                <path 
                  d="M 40,5 C 45,5 47,8 48,15 C 49,25 51,30 52,35 C 53,42 55,45 53,50 C 50,55 49,60 48,65 C 47,72 49,75 48,80 C 47,85 45,88 44,92 C 43,95 40,98 38,102 C 37,105 38,107 40,110 C 45,115 50,115 55,115 C 60,111 65,108 70,105 C 72,100 75,90 75,80 C 74,70 76,60 75,50 C 73,40 76,30 75,20 C 74,15 72,10 70,5 Z" 
                  className="fill-stone-200 stroke-stone-300 stroke-[0.85]" 
                />
                
                {/* Visual Route Lines: Lisboa -> Sagres (Image 2 recommendation line Highlight) */}
                <path 
                  d="M 45,80 Q 40,90 42,95 T 38,102" 
                  fill="none" 
                  className="stroke-primary stroke-[1.5] stroke-dasharray-[3] animate-[dash_4s_linear_infinite]"
                  id="route-path-lisboa-sagres"
                />

                {/* Additional connecting route dots */}
                <circle cx="45" cy="80" r="1.5" className="fill-primary" />
                <circle cx="38" cy="102" r="1.5" className="fill-primary" />
              </svg>

              {/* Render dynamic interactive HTML Marker Points on top of relative container matching the lat/lng coords */}
              <div className="absolute inset-0 p-6 flex items-center justify-center">
                <div className="relative w-full h-full max-h-[480px] max-w-[340px]">
                  
                  {/* Dynamic markers mapped onto absolute points */}
                  {filteredMarkers.map((marker) => (
                    <button
                      key={marker.id}
                      className="absolute group z-10 focus:outline-none"
                      style={{ top: `${marker.lat}%`, left: `${marker.lng}%` }}
                      onClick={() => setSelectedMarker(marker)}
                    >
                      <div className={getMarkerStyle(marker.type, selectedMarker?.id === marker.id)}>
                        {/* Tiny center dot */}
                        <div className="w-1.5 h-1.5 rounded-full bg-white"></div>
                      </div>

                      {/* Hover Tooltip label popup */}
                      <span className="pointer-events-none absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 px-2.5 py-1 bg-stone-900 text-stone-50 text-[10px] whitespace-nowrap rounded-md opacity-0 group-hover:opacity-100 transition-opacity font-bold shadow-md">
                        {marker.label}
                      </span>
                    </button>
                  ))}

                </div>
              </div>

              {/* Float Card Indicator (Image 2 bottom right element detail) */}
              <div className="absolute bottom-5 right-5 left-5 bg-white rounded-2xl p-3.5 shadow-lg border border-stone-100 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                    <Route className="w-4 h-4 stroke-[2.5]" />
                  </div>
                  <div>
                    <h5 className="text-[11px] font-extrabold text-stone-900 font-display">Lisboa → Sagres</h5>
                    <p className="text-[10px] text-stone-400 font-bold uppercase tracking-wider">Rota Recomendada • 3 Dias</p>
                  </div>
                </div>
                
                <button 
                  onClick={() => onNavigate('pacotes')}
                  className="w-7 h-7 bg-primary text-stone-50 rounded-full flex items-center justify-center hover:bg-primary-container transition-colors focus:outline-none cursor-pointer"
                >
                  <Compass className="w-4 h-4" />
                </button>
              </div>

            </div>

            <p className="text-stone-400 text-[10px] font-bold uppercase tracking-wider text-center mt-3 flex items-center gap-1">
              <span>●</span> Clica nos pontos no mapa para inspecionar os detalhes
            </p>
          </div>

        </div>
      </section>

      {/* ⭐ TRUST PROOFS & ACCENTS */}
      <section className="bg-stone-100 py-12 border-t border-b border-stone-200/50">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
          <div className="space-y-1">
            <h4 className="text-3xl font-extrabold text-primary font-display">4.9★</h4>
            <p className="text-xs text-stone-500 font-bold uppercase tracking-wider">Classificação Média</p>
          </div>
          <div className="space-y-1">
            <h4 className="text-3xl font-extrabold text-stone-800 font-display">500+</h4>
            <p className="text-xs text-stone-500 font-bold uppercase tracking-wider">Aventuras Concluídas</p>
          </div>
          <div className="space-y-1">
            <h4 className="text-3xl font-extrabold text-stone-800 font-display">100%</h4>
            <p className="text-xs text-stone-500 font-bold uppercase tracking-wider">Processo Seguro</p>
          </div>
          <div className="space-y-1">
            <h4 className="text-3xl font-extrabold text-primary font-display">+20</h4>
            <p className="text-xs text-stone-500 font-bold uppercase tracking-wider">Parceiros Oficiais</p>
          </div>
        </div>
      </section>

    </div>
  );
}
