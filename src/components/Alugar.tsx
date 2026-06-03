import React, { useState, useEffect } from 'react';
import { INITIAL_CARAVANS } from '../data';
import { Caravan } from '../types';
import { Minus, Plus, Star, MapPin, Heart, Info, Play, Calendar, DollarSign, Users, ShieldAlert, CheckCircle } from 'lucide-react';

export default function Alugar() {
  const [caravans, setCaravans] = useState<Caravan[]>(INITIAL_CARAVANS);
  const [favoriteIds, setFavoriteIds] = useState<string[]>(['1']); // Pre-like first one like the image
  const [passengerCount, setPassengerCount] = useState(4); // Default 4 like image x4
  const [maxPrice, setMaxPrice] = useState(120); // Default 120 like image
  const [easyDrive, setEasyDrive] = useState(true); // Default true like image
  const [departureDate, setDepartureDate] = useState('2026-06-12');
  const [returnDate, setReturnDate] = useState('2026-06-18');
  
  // Modal for secure booking confirmation
  const [selectedCaravanToBook, setSelectedCaravanToBook] = useState<Caravan | null>(null);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [showVideoModal, setShowVideoModal] = useState(false);

  // Nights calculation
  const start = new Date(departureDate);
  const end = new Date(returnDate);
  const diffTime = Math.abs(end.getTime() - start.getTime());
  const nightsCount = isNaN(diffTime) ? 6 : Math.ceil(diffTime / (1000 * 60 * 60 * 24));

  // Auto Cost Estimator math matches Image 4 exactly
  const activeCaravanPrice = caravans[0].dailyPrice; // Ocean Breeze is 90
  const rentalCost = nightsCount * activeCaravanPrice; // 6 * 90 = 540€ matches Image 4!
  const fuelEst = 80;
  const tollsEst = 35;
  const foodEst = 120;
  const totalGroupCost = rentalCost + fuelEst + tollsEst + foodEst; // 540 + 80 + 35 + 120 = 775€ matches Image 4!
  const costPerPerson = parseFloat((totalGroupCost / passengerCount).toFixed(2)); // x4 = 193.75€ matches Image 4!

  const handleFavoriteToggle = (id: string) => {
    if (favoriteIds.includes(id)) {
      setFavoriteIds(favoriteIds.filter(favId => favId !== id));
    } else {
      setFavoriteIds([...favoriteIds, id]);
    }
  };

  const incrementPassengers = () => {
    if (passengerCount < 10) setPassengerCount(prev => prev + 1);
  };

  const decrementPassengers = () => {
    if (passengerCount > 1) setPassengerCount(prev => prev - 1);
  };

  return (
    <div className="w-full bg-stone-50 min-h-screen py-8 text-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* ==================== LEFT FILTER SIDEBAR (Image 4 Left) ==================== */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Filter wrapper */}
            <div className="bg-white rounded-3xl p-6 border border-stone-200/60 shadow-sm space-y-6">
              <h3 className="text-xl font-extrabold text-stone-900 font-sans tracking-tight">
                Filtros Avançados
              </h3>

              {/* Date pickers */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] font-extrabold text-stone-400 uppercase tracking-widest mb-1.5 pl-0.5">Partida</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none" />
                    <input 
                      type="date" 
                      className="w-full pl-9 pr-2 py-2.5 bg-stone-50 border border-stone-200/80 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[#b43c00]"
                      value={departureDate}
                      onChange={(e) => setDepartureDate(e.target.value)}
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-extrabold text-stone-400 uppercase tracking-widest mb-1.5 pl-0.5">Regresso</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none" />
                    <input 
                      type="date" 
                      className="w-full pl-9 pr-2 py-2.5 bg-stone-50 border border-stone-200/80 rounded-xl text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-[#b43c00]"
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                    />
                  </div>
                </div>
              </div>

              {/* Passenger incrementer */}
              <div>
                <label className="block text-[10px] font-extrabold text-stone-400 uppercase tracking-widest mb-2 pl-0.5">Passageiros</label>
                <div className="flex items-center justify-between py-2 px-4 bg-stone-50 border border-stone-200/70 rounded-xl shadow-sm">
                  <button 
                    onClick={decrementPassengers}
                    className="w-8 h-8 rounded-lg bg-white border border-stone-200 flex items-center justify-center hover:bg-stone-50 active:scale-95 transition-all text-stone-700 focus:outline-none cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="text-sm font-extrabold text-stone-900">{passengerCount} Pessoas</span>
                  <button 
                    onClick={incrementPassengers}
                    className="w-8 h-8 rounded-lg bg-white border border-stone-200 flex items-center justify-center hover:bg-stone-50 active:scale-95 transition-all text-stone-700 focus:outline-none cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Price Cap limits slider */}
              <div>
                <div className="flex justify-between items-center mb-1.5 pr-0.5">
                  <label className="block text-[10px] font-extrabold text-stone-400 uppercase tracking-widest pl-0.5">Orçamento Máx.</label>
                  <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-md">Até {maxPrice}€ / noite</span>
                </div>
                <input 
                  type="range" 
                  min="50" 
                  max="200" 
                  step="5"
                  className="w-full accent-primary cursor-pointer"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                />
              </div>
            </div>

            {/* Easy Drive Mode Banner Toggle */}
            <div className="bg-sky-50 rounded-3xl p-5 border border-sky-100 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 bg-sky-200/60 rounded-lg text-sky-800">
                    <CheckCircle className="w-4.5 h-4.5 stroke-[2.5]" />
                  </div>
                  <div>
                    <h4 className="text-xs font-extrabold text-sky-955">Modo Easy Drive</h4>
                  </div>
                </div>
                
                {/* Switcher Toggle */}
                <button 
                  onClick={() => setEasyDrive(!easyDrive)}
                  className={`w-12 h-6.5 rounded-full p-0.5 transition-colors duration-300 focus:outline-none cursor-pointer ${
                    easyDrive ? 'bg-sky-600' : 'bg-stone-300'
                  }`}
                >
                  <div className={`bg-white w-5.5 h-5.5 rounded-full shadow-md transform transition-transform duration-300 ${
                    easyDrive ? 'translate-x-5.5' : 'translate-x-0'
                  }`} />
                </button>
              </div>

              <p className="text-sky-800/80 text-[11px] font-medium leading-relaxed">
                Apenas carrinhas compactas, perfeitas para iniciantes que viajam nas nossas estradas nacionais pela primeira vez.
              </p>

              <button 
                onClick={() => setShowVideoModal(true)}
                className="flex items-center gap-1.5 text-xs font-extrabold text-sky-900 hover:underline pl-0.5 pt-1 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-sky-905" />
                Ver: Como Estacionar (2min)
              </button>
            </div>

            {/* Live Cost Estimation Module */}
            <div className="bg-stone-50 border border-stone-200 shadow-inner rounded-3xl p-6 space-y-4">
              <div className="flex items-center gap-2 border-b border-stone-200/50 pb-3">
                <DollarSign className="w-4.5 h-4.5 text-primary" />
                <h4 className="text-sm font-extrabold text-stone-900 font-sans uppercase tracking-wider">Estimativa de Custos</h4>
              </div>

              <div className="space-y-2 text-stone-600 text-xs">
                <div className="flex justify-between items-center">
                  <span>🚗 Aluguer ({nightsCount} noites)</span>
                  <span className="font-bold text-stone-900">{rentalCost}€</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>⛽ Combustível (Est.)</span>
                  <span className="font-bold text-stone-900">~{fuelEst}€</span>
                </div>
                <div className="flex justify-between items-center">
                  <span>🛣️ Portagens</span>
                  <span className="font-bold text-stone-900">~{tollsEst}€</span>
                </div>
                <div className="flex justify-between items-center border-b border-stone-200/40 pb-2.5">
                  <span>🥯 Alimentação (Est.)</span>
                  <span className="font-bold text-stone-900">~{foodEst}€</span>
                </div>

                <div className="flex justify-between items-center text-sm font-extrabold text-stone-900 pt-1.5">
                  <span>TOTAL GRUPO</span>
                  <span className="text-primary text-base font-black">{totalGroupCost}€</span>
                </div>

                <div className="flex justify-between items-center text-xs font-extrabold bg-primary/5 text-primary p-2.5 rounded-xl border border-primary/15">
                  <span>Por pessoa (x{passengerCount})</span>
                  <span className="text-sm font-black">{costPerPerson}€</span>
                </div>
              </div>

              <p className="text-[10px] text-stone-400 text-center leading-normal pt-1 flex items-center justify-center gap-1">
                <Info className="w-3.5 h-3.5 text-stone-400 shrink-0" />
                <span>Os valores de combustível e alimentação são médias comunitárias.</span>
              </p>
            </div>

          </div>

          {/* ==================== RIGHT CATALOG CARDS (Image 4 Right) ==================== */}
          <div className="lg:col-span-8 space-y-6">
            
            <div className="flex justify-between items-center border-b border-stone-200 pb-4">
              <div>
                <h2 className="text-2xl font-black text-stone-900 tracking-tight font-sans">
                  Escolhe a tua Estrada
                </h2>
                <p className="text-stone-400 text-xs font-semibold pl-0.5 mt-0.5">
                  {caravans.filter(van => !((easyDrive && van.category === 'Autocaravana') || van.dailyPrice > maxPrice)).length} de {caravans.length} carrinhas disponíveis para as tuas datas.
                </p>
              </div>

              <select className="bg-stone-100 border border-stone-200 rounded-xl px-3 py-1.5 text-xs font-bold focus:outline-none text-stone-700">
                <option>Recomendados</option>
                <option>Preço: Mais Baixo</option>
                <option>Preço: Mais Alto</option>
                <option>Melhor Classificados</option>
              </select>
            </div>

            {/* Catalog Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {caravans.map((van) => {
                const isFavorite = favoriteIds.includes(van.id);
                // Hard Filter Rule:
                // Is this caravan hidden/blurred by Easy Drive modifier? (If it's of category 'Autocaravana' or price is > maxPrice)
                const isFilteredOut = (easyDrive && van.category === 'Autocaravana') || van.dailyPrice > maxPrice;

                return (
                  <div 
                    key={van.id}
                    className="relative bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-md border border-stone-150 transition-all duration-300 transform"
                  >
                    
                    {/* Caravan Layout Graphic */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
                      <img 
                        src={van.image} 
                        alt={van.name}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-500 hover:scale-103"
                        referrerPolicy="no-referrer"
                      />

                      {/* Header absolute pill tags */}
                      <div className="absolute top-4 left-4 flex gap-2">
                        {van.badge && (
                          <span className="bg-sky-600 text-white text-[9px] font-black tracking-widest px-2.5 py-1 rounded-full uppercase shadow-sm">
                            {van.badge}
                          </span>
                        )}
                        <span className="bg-white/95 text-stone-800 text-[9px] font-black tracking-widest px-2.5 py-1 rounded-full uppercase shadow-sm border border-stone-100">
                          {van.category === 'Premium' ? 'PREMIUM' : 'COMFORT'}
                        </span>
                      </div>

                      {/* Favorite Button (Heart) */}
                      <button
                        onClick={() => handleFavoriteToggle(van.id)}
                        className={`absolute top-4 right-4 w-9 h-9 rounded-full flex items-center justify-center border transition-all active:scale-90 shadow-sm focus:outline-none cursor-pointer ${
                          isFavorite 
                            ? 'bg-primary border-primary text-white' 
                            : 'bg-white border-stone-200 text-stone-400 hover:text-stone-600'
                        }`}
                      >
                        <Heart className={`w-4.5 h-4.5 ${isFavorite ? 'fill-current stroke-[2]' : 'stroke-[2.5]'}`} />
                      </button>
                    </div>

                    {/* Middle Info Details */}
                    <div className="p-5 space-y-3 bg-white">
                      <div className="flex justify-between items-start">
                        <div>
                          <h4 className="text-base font-extrabold text-stone-900 font-sans tracking-tight">
                            {van.name}
                          </h4>
                          <div className="flex items-center gap-1 text-[11px] text-stone-400 font-bold uppercase tracking-wider mt-0.5">
                            <MapPin className="w-3.5 h-3.5 stroke-[2] shrink-0 text-stone-400" />
                            <span>{van.location}</span>
                          </div>
                        </div>

                        {/* Rating block */}
                        <div className="flex items-center gap-1 bg-amber-50 px-2 py-1 rounded-lg border border-amber-100 shrink-0">
                          <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                          <span className="text-[11px] font-black text-amber-900">{van.rating.toFixed(1)}</span>
                        </div>
                      </div>

                      {/* Amenities Horizontal List */}
                      <div className="flex flex-wrap gap-2 pt-1 pb-1">
                        {van.amenities.map((amenity, idx) => (
                          <span key={idx} className="bg-stone-100 hover:bg-stone-200/55 rounded-lg px-2.5 py-1 text-[10px] font-extrabold text-stone-600 tracking-wide transition-colors">
                            {amenity}
                          </span>
                        ))}
                      </div>

                      {/* Footer with Price block and Booking button */}
                      <div className="flex justify-between items-center border-t border-stone-100 pt-3.5">
                        <div>
                          <span className="text-lg font-black text-primary leading-none">{van.dailyPrice}€</span>
                          <span className="text-[10px] font-extrabold text-stone-400 tracking-wider uppercase ml-1">/ noite</span>
                        </div>

                        <button 
                          onClick={() => { setSelectedCaravanToBook(van); setBookingConfirmed(false); }}
                          className="bg-primary hover:bg-primary-container text-stone-50 text-xs font-extrabold px-5 py-2.5 rounded-xl transition-all shadow-sm active:scale-97 cursor-pointer"
                        >
                          Reservar
                        </button>
                      </div>
                    </div>

                    {/* ==================== HIGH FIDELITY EASY-DRIVE BLUR OVERLAY (Image 4 bottom) ==================== */}
                    {isFilteredOut && (
                      <div className="absolute inset-0 z-10 bg-white/70 backdrop-blur-[6px] flex flex-col items-center justify-center p-6 text-center transition-all duration-500">
                        <div className="p-3 bg-stone-100 rounded-full text-stone-500 border border-stone-200 shadow-sm mb-3">
                          <ShieldAlert className="w-6 h-6 stroke-[2.5]" />
                        </div>
                        
                        <h4 className="text-sm font-black text-stone-800 tracking-tight font-sans">
                          Oculto pelo filtro
                        </h4>
                        <p className="text-[11px] text-stone-400 font-bold uppercase tracking-wider mt-0.5 mb-4">
                          {easyDrive && van.category === 'Autocaravana' 
                            ? 'Requer carta de condução Tipo B' 
                            : `Preço acima do orçamento máximo (${maxPrice}€)`}
                        </p>

                        <button 
                          onClick={() => {
                            if (easyDrive && van.category === 'Autocaravana') setEasyDrive(false);
                            if (van.dailyPrice > maxPrice) setMaxPrice(150);
                          }}
                          className="px-4 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-lg text-[10px] font-bold tracking-widest uppercase transition-all shadow-sm cursor-pointer"
                        >
                          Ver Detalhes
                        </button>
                      </div>
                    )}

                  </div>
                );
              })}
            </div>

            <div className="w-full text-center py-6 border-t border-stone-250/30">
              <button className="px-6 py-3 bg-white hover:bg-stone-100 border border-stone-200 rounded-xl text-xs font-bold text-stone-700 shadow-sm cursor-pointer transition-all">
                Carregar mais opções
              </button>
            </div>

          </div>

        </div>
      </div>

      {/* EASY-DRIVE VIDEO MODAL */}
      {showVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-stone-950 rounded-3xl w-full max-w-2xl border border-white/10 overflow-hidden relative">
            <div className="p-4 bg-stone-900 border-b border-white/5 flex justify-between items-center">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Como Estacionar Campervans de forma Segura</h3>
              <button 
                onClick={() => setShowVideoModal(false)}
                className="text-stone-400 hover:text-white font-bold text-xs"
              >
                Voltar [X]
              </button>
            </div>
            
            {/* Visual simulation of a video player playing Portuguese caravan parking tutorial */}
            <div className="relative aspect-video bg-stone-900 flex flex-col justify-center items-center p-8 text-center text-stone-400 text-xs">
              <div className="w-16 h-16 rounded-full bg-sky-600 text-white flex items-center justify-center mb-4 border border-sky-350 shadow-lg animate-pulse">
                <Play className="w-6 h-6 fill-current ml-1" />
              </div>
              <p className="font-extrabold text-sm text-stone-200 mb-1">Dicas Práticas para Estacionar na Costa Vicentina</p>
              <p className="max-w-md leading-relaxed text-stone-400">
                Aprende a fazer marcha-atrás assistida, calibrar espelhos laterais e escolher pontos planos seguros e autorizados em segurança na costa de Portugal.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* SECURE BOOKING SYSTEM MODAL CONTAINER */}
      {selectedCaravanToBook && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-6 w-full max-w-md shadow-2xl relative text-stone-800 border border-stone-100">
            <button 
              onClick={() => setSelectedCaravanToBook(null)}
              className="absolute right-4 top-4 text-stone-400 hover:text-stone-600 font-bold"
            >
              ✕
            </button>

            {!bookingConfirmed ? (
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-primary/10 rounded-xl text-primary">
                    <Calendar className="w-5 h-5 stroke-[2.5]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-black text-stone-900 font-sans">Reservar {selectedCaravanToBook.name}</h3>
                    <p className="text-[10px] text-stone-450 font-bold uppercase tracking-widest">Confirmação de Período</p>
                  </div>
                </div>

                <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200/55 space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-stone-500 font-medium">Período Selecionado:</span>
                    <span className="font-bold text-stone-900">{departureDate} a {returnDate}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-stone-500 font-medium">Número de Noites:</span>
                    <span className="font-bold text-primary">{nightsCount} noites</span>
                  </div>
                  <div className="flex justify-between border-t border-stone-200/40 pt-2 text-sm font-extrabold text-stone-900">
                    <span>Custo Estimado do Aluguer:</span>
                    <span>{nightsCount * selectedCaravanToBook.dailyPrice}€</span>
                  </div>
                </div>

                <div className="text-xs text-stone-500 bg-amber-50 p-3 rounded-2xl border border-amber-200/40 flex items-start gap-2 leading-relaxed">
                  <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <span>A reserva requer o pagamento de caução e apresentação de carta de condução tipo B no momento da entrega do veículo.</span>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <button
                    onClick={() => setSelectedCaravanToBook(null)}
                    className="py-3 bg-stone-100 text-stone-700 rounded-xl font-bold text-xs hover:bg-stone-200 transition-all cursor-pointer text-center"
                  >
                    Cancelar
                  </button>
                  <button
                    onClick={() => setBookingConfirmed(true)}
                    className="py-3 bg-primary text-white rounded-xl font-bold text-xs hover:bg-primary-container transition-all cursor-pointer text-center shadow-lg shadow-black/5"
                  >
                    Confirmar Reserva
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-6 space-y-4">
                <div className="w-14 h-14 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle className="w-8 h-8 stroke-[2.5]" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-lg font-black text-stone-900 font-sans">Aventura Reservada! 🎉</h3>
                  <p className="text-xs text-stone-500 max-w-sm mx-auto leading-relaxed pl-1 pr-1">
                    Parabéns! Registámos a tua reserva da <strong>{selectedCaravanToBook.name}</strong> com sucesso para o período selecionado.
                  </p>
                </div>

                <div className="p-3 bg-stone-100 border rounded-2xl text-[11px] font-semibold text-stone-600 leading-normal pl-4 pr-4">
                  Enviámos todos os detalhes, voucher oficial de pick-up e o método do pagamento da caução segura para o teu email.
                </div>

                <button
                  onClick={() => setSelectedCaravanToBook(null)}
                  className="px-6 py-2.5 bg-stone-900 text-white rounded-xl text-xs font-bold hover:bg-stone-800 transition-all w-full cursor-pointer"
                >
                  OK, Excelente!
                </button>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
