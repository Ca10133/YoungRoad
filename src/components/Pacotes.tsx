import React, { useState } from 'react';
import { TOUR_PACKAGES } from '../data';
import { Compass, Sparkles, AlertCircle, RefreshCw, Calendar, ArrowRight, Star } from 'lucide-react';

export default function Pacotes() {
  const [maxBudget, setMaxBudget] = useState('500');
  const [fromDate, setFromDate] = useState('2026-06-15');
  const [toDate, setToDate] = useState('25-06-2026');
  
  // Surprise simulator state
  const [rollingSurprise, setRollingSurprise] = useState(false);
  const [showSurpriseResult, setShowSurpriseResult] = useState(false);
  const [surpriseResult, setSurpriseResult] = useState<{
    route: string;
    description: string;
    nights: number;
    vanIncluded: string;
    totalPrice: number;
    score: string;
    photo: string;
  } | null>(null);

  const handleSurpriseClick = (e: React.FormEvent) => {
    e.preventDefault();
    if (!maxBudget) {
      alert('Por favor especifica o teu orçamento máximo.');
      return;
    }
    setRollingSurprise(true);
    setShowSurpriseResult(false);

    const surpriseLocations = [
      {
        route: 'Roteiro Secreto Costa Vicentina',
        description: 'Um refúgio intocado entre penhascos selvagens, praias desertas em Aljezur e o pôr do sol mais espetacular da Europa no Cabo de São Vicente.',
        nights: 4,
        vanIncluded: 'Ocean Breeze VW',
        totalPrice: 440,
        score: '4.9★',
        photo: 'https://images.unsplash.com/photo-1542152882-f5ce9ec19ef6?auto=format&fit=crop&q=80&w=800'
      },
      {
        route: 'Expedição Selvagem Peneda-Gerês',
        description: 'Explora cascatas remotas de águas cristalinas, lagoas turquesa e acampa por entre carvalhos centenários no único parque nacional de Portugal.',
        nights: 5,
        vanIncluded: 'Sunny Nomads VW',
        totalPrice: 490,
        score: '5.0★',
        photo: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&q=80&w=800'
      },
      {
        route: 'Maravilhas das Beiras & Termas',
        description: 'Uma rota mística do Douro às aldeias de xisto na Serra da Estrela com paragens em praias fluviais e queijarias tradicionais da região centro.',
        nights: 3,
        vanIncluded: 'Grand Tourer Mercedes',
        totalPrice: 380,
        score: '4.8★',
        photo: 'https://images.unsplash.com/photo-1546708973-b339540b5162?auto=format&fit=crop&q=80&w=800'
      }
    ];

    setTimeout(() => {
      // Pick based on budget constraints safely
      const budgetValue = Number(maxBudget) || 500;
      let matched = surpriseLocations.filter(loc => loc.totalPrice <= budgetValue);
      if (matched.length === 0) matched = [surpriseLocations[2]]; // fallback cheapest Beiras
      
      const chosen = matched[Math.floor(Math.random() * matched.length)];
      setSurpriseResult(chosen);
      setRollingSurprise(false);
      setShowSurpriseResult(true);
    }, 1800);
  };

  return (
    <div className="w-full bg-stone-50 min-h-screen py-8 text-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header (Image 3 Top style) */}
        <div className="text-center max-w-xl mx-auto mb-12 space-y-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 bg-sky-150/40 text-sky-850 border border-sky-200 rounded-full text-[10px] font-black uppercase tracking-widest pl-3.5 pr-3.5">
            <Sparkles className="w-3.5 h-3.5 text-sky-600 animate-spin" />
            FESTIVAL SEASON
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-stone-900 font-sans tracking-tight leading-none">
            Pacotes Turísticos
          </h1>
          <p className="text-stone-400 text-xs sm:text-sm font-semibold pl-1 pr-1">
            Descobre rotas exclusivas pela costa portuguesa ou deixa que o destino te surpreenda.
          </p>
        </div>

        {/* Kurated pre-made paths (Image 3 Grid) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {TOUR_PACKAGES.map((pack) => (
            <div 
              key={pack.id} 
              className="relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-md border border-stone-200/50 transition-all duration-300 flex flex-col group"
            >
              
              {/* Photo Area */}
              <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
                <img 
                  src={pack.image} 
                  alt={pack.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-102"
                  referrerPolicy="no-referrer"
                />

                {/* Hot badge conditional (Image 3 figueiras card) */}
                {pack.isHot && (
                  <span className="absolute top-4 right-4 bg-orange-700 text-white text-[9px] font-black tracking-widest px-3 py-1 rounded-full uppercase shadow-md flex items-center gap-1 border border-orange-500">
                    🔥 Hot
                  </span>
                )}

                {/* Tag badges inside card overlapping bottom of image area */}
                <div className="absolute bottom-4 left-4 flex flex-wrap gap-1.5">
                  {pack.tags.map((tag, i) => (
                    <span 
                      key={i} 
                      className={`text-[9px] font-black uppercase tracking-widest px-2.5 py-1 rounded-full shadow-sm border ${
                        pack.id === 'p1' 
                          ? 'bg-emerald-100/90 border-emerald-300 text-emerald-950' 
                          : 'bg-sky-100/90 border-sky-300 text-sky-950'
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Text Description Block */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="text-lg font-black text-stone-900 font-sans tracking-tight">
                    {pack.title}
                  </h3>
                  <p className="text-stone-500 text-xs leading-relaxed">
                    {pack.subtitle}
                  </p>
                </div>

                <div className="border-t border-stone-100 pt-5 mt-5 flex justify-end">
                  <button 
                    onClick={() => alert(`Roteiro para ${pack.title} selecionado! Vamos direcionar-te para a escolha das datas.`)}
                    className="flex items-center gap-2 px-5 py-2.5 bg-primary hover:bg-primary-container text-stone-50 text-xs font-black rounded-xl shadow-md cursor-pointer transition-all active:scale-[0.97]"
                  >
                    Ver Roteiro
                    <ArrowRight className="w-3.5 h-3.5 text-white" />
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

        {/* ==================== VAN SURPRESA SECTION (Image 3 bottom dotted panel) ==================== */}
        <section className="relative overflow-hidden bg-stone-900 rounded-3xl border border-stone-800 p-8 text-white shadow-xl">
          
          {/* Subtle Dotted Matrix Graphic simulated in CSS inline pattern */}
          <div 
            className="absolute inset-0 opacity-15" 
            style={{ 
              backgroundImage: 'radial-gradient(ellipse at center, #ffffff 1px, transparent 1.5px)', 
              backgroundSize: '16px 16px' 
            }}
          ></div>

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-8 items-center z-10">
            
            {/* Left promo segment */}
            <div className="lg:col-span-5 space-y-4">
              <span className="flex items-center gap-2 text-[10px] font-black text-amber-500 uppercase tracking-widest pl-0.5">
                ✈️ AVENTURA
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-stone-100 font-sans tracking-tight">
                Van Surpresa
              </h2>
              <p className="text-stone-400 text-xs sm:text-sm leading-relaxed pr-2">
                Sem stress. Escolhe o teu budget máximo, define as tuas datas e nós tratamos do resto. Uma viagem secreta à tua espera.
              </p>
            </div>

            {/* Right Interactive White Widget box */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 text-stone-800 shadow-lg border border-stone-100/90 max-w-lg mx-auto w-full">
              
              <form onSubmit={handleSurpriseClick} className="space-y-4">
                
                {/* Budget selector */}
                <div>
                  <label className="block text-[9px] font-black text-stone-400 uppercase tracking-widest mb-1.5 pl-0.5">
                    Budget Máximo (€)
                  </label>
                  <input
                    type="number"
                    min="300"
                    max="1000"
                    placeholder="Ex: 500"
                    required
                    className="w-full bg-stone-50 border border-stone-200 rounded-xl p-3 text-xs font-bold focus:outline-none focus:ring-1 focus:ring-primary text-stone-800"
                    value={maxBudget}
                    onChange={(e) => setMaxBudget(e.target.value)}
                  />
                </div>

                {/* Calendar fields */}
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[9px] font-black text-stone-400 uppercase tracking-widest mb-1.5 pl-0.5">Partida</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none" />
                      <input 
                        type="date" 
                        required
                        className="w-full pl-9 pr-2 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs font-bold focus:outline-none"
                        value={fromDate}
                        onChange={(e) => setFromDate(e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[9px] font-black text-stone-400 uppercase tracking-widest mb-1.5 pl-0.5">Regresso</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none" />
                      <input 
                        type="text" 
                        required
                        placeholder="25-06-2026"
                        className="w-full pl-9 pr-2 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs font-bold focus:outline-none placeholder-stone-400"
                        value={toDate}
                        onChange={(e) => setToDate(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {/* Button actions */}
                <button
                  type="submit"
                  disabled={rollingSurprise}
                  className="w-full bg-primary hover:bg-primary-container text-white py-4 rounded-xl font-black text-xs uppercase tracking-wider shadow-md transition-all active:scale-[0.98] cursor-pointer flex items-center justify-center gap-1.5"
                >
                  {rollingSurprise ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-white" />
                      <span>A traçar rota secreta...</span>
                    </>
                  ) : (
                    <>
                      <span>Surpreende-me 🎲</span>
                    </>
                  )}
                </button>

              </form>

              {/* Reveal result area if active */}
              {showSurpriseResult && surpriseResult && (
                <div className="mt-5 border-t border-stone-200/50 pt-5 space-y-4 animate-fade-in text-stone-800">
                  <div className="flex items-center gap-2">
                    <span className="p-1 px-2.5 bg-amber-100 text-amber-900 border border-amber-300 rounded-full text-[10px] font-black uppercase tracking-widest animate-bounce">
                      Sucesso!
                    </span>
                    <h4 className="text-sm font-black text-stone-900 font-sans uppercase tracking-wide">Revelado:</h4>
                  </div>

                  {/* Secret visual card */}
                  <div className="bg-stone-50 border border-stone-200 rounded-2xl overflow-hidden shadow-sm">
                    <img 
                      src={surpriseResult.photo} 
                      alt={surpriseResult.route}
                      className="h-32 w-full object-cover"
                      referrerPolicy="no-referrer"
                    />

                    <div className="p-4 space-y-2.5 text-xs text-stone-600">
                      <div className="flex justify-between items-start">
                        <h5 className="font-extrabold text-stone-900 text-sm">{surpriseResult.route}</h5>
                        <div className="flex items-center gap-0.5 bg-amber-50 px-1.5 py-0.5 rounded-md border border-amber-100 text-[10px] font-black text-amber-900 shrink-0">
                          <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                          <span>{surpriseResult.score}</span>
                        </div>
                      </div>
                      
                      <p className="leading-relaxed text-stone-500">{surpriseResult.description}</p>
                      
                      <div className="border-t border-stone-200/40 pt-2.5 text-[11px] font-bold text-stone-800 flex justify-between">
                        <span>Carrinha + {surpriseResult.nights} noites:</span>
                        <span className="text-primary font-black">{surpriseResult.totalPrice}€ total</span>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => alert('Parabéns pela coragem! Rota secreta associada ao teu perfil para validação.')}
                    className="w-full py-2.5 bg-stone-900 hover:bg-stone-800 text-stone-50 rounded-xl text-xs font-bold transition-all cursor-pointer"
                  >
                    Garantir esta Viagem
                  </button>
                </div>
              )}

            </div>

          </div>
        </section>

      </div>
    </div>
  );
}
