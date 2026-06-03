import React, { useState } from 'react';
import { Tag, Calendar, Truck, ShieldAlert, Sparkles, Scale, Wallet, Headphones, CheckCircle } from 'lucide-react';

export default function Disponibilizar() {
  const [licencePlate, setLicencePlate] = useState('');
  const [regYear, setRegYear] = useState('');
  const [model, setModel] = useState('');
  const [category, setCategory] = useState<'Campervan' | 'Autocaravana' | 'Transformada' | 'Premium'>('Campervan');
  
  // Dynamic Simulator inputs
  const [dailyRate, setDailyRate] = useState(100);
  const [daysPerYear, setDaysPerYear] = useState(40);
  
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  // Math calculation
  const grossIncome = dailyRate * daysPerYear;
  const ownerShare = parseFloat((grossIncome * 0.9).toFixed(2));
  const servicesCharge = parseFloat((grossIncome * 0.1).toFixed(2));

  const handleRegisterVehicle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!licencePlate || !regYear || !model) {
      alert('Por favor, preencha todos os campos obrigatórios da carrinha.');
      return;
    }
    setSubmitting(true);
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="w-full bg-stone-50 min-h-screen py-8 text-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title header */}
        <div className="mb-8 pl-1">
          <h1 className="text-3xl sm:text-4xl font-black text-stone-900 tracking-tight font-sans">
            Rentabiliza a tua Van.
          </h1>
          <p className="text-stone-400 text-sm font-semibold mt-1">
            Junta-te à YoungRoad, partilha as tuas aventuras e ganha dinheiro. Nós tratamos de quase tudo, tu ficas com a maior fatia.
          </p>
        </div>

        {submitted ? (
          <div className="bg-white rounded-3xl p-8 border border-stone-200/60 shadow-md text-center max-w-xl mx-auto space-y-5 animate-fade-in my-10">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-md">
              <CheckCircle className="w-9 h-9 stroke-[2.5]" />
            </div>
            
            <h3 className="text-2xl font-black text-stone-900 font-sans tracking-tight">Veículo Submetido! 🎉</h3>
            <p className="text-stone-500 text-xs sm:text-sm leading-relaxed max-w-md mx-auto">
              Agradecemos a submissão da tua carrinha <strong>{model}</strong> ({category}). A nossa equipa entrará em contacto contigo pelo telemóvel e email nas próximas 48h para marcar a inspeção obrigatória.
            </p>

            <div className="p-4 bg-stone-50 rounded-2xl border border-stone-200/50 text-left text-xs text-stone-600 space-y-1">
              <p>● <strong>Registo Provisório:</strong> Ativo</p>
              <p>● <strong>Próximo Passo:</strong> Inspeção mecânica gratuita da YoungRoad</p>
              <p>● <strong>Matrícula Registada:</strong> {licencePlate.toUpperCase()}</p>
            </div>

            <button 
              onClick={() => { setSubmitted(false); setLicencePlate(''); setRegYear(''); setModel(''); }}
              className="px-6 py-3 bg-primary hover:bg-primary-container text-white rounded-xl text-xs font-bold transition-all shadow-md active:scale-97 cursor-pointer"
            >
              Registrar outra van
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* ==================== LEFT VEHICLE DETAIL FORM (Image 5 Left) ==================== */}
            <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-stone-200/60 shadow-sm space-y-6">
              <h2 className="text-xl font-extrabold text-stone-900 font-sans tracking-tight border-b border-stone-100 pb-3">
                Dados do Veículo
              </h2>

              <form className="space-y-5" onSubmit={handleRegisterVehicle}>
                
                {/* Inputs Row */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-extrabold text-stone-400 uppercase tracking-widest mb-1.5 pl-0.5">Matrícula</label>
                    <div className="relative">
                      <Tag className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-450" />
                      <input 
                        type="text" 
                        required
                        placeholder="AA-00-AA"
                        className="w-full pl-9 pr-3 py-2.5 bg-stone-50 border border-stone-200/80 rounded-xl text-xs font-bold uppercase focus:outline-none focus:ring-1 focus:ring-primary"
                        value={licencePlate}
                        onChange={(e) => setLicencePlate(e.target.value)}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[10px] font-extrabold text-stone-400 uppercase tracking-widest mb-1.5 pl-0.5">Ano de Registo</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                      <input 
                        type="number" 
                        min="1950" 
                        max="2026" 
                        required
                        placeholder="Ex: 2018"
                        className="w-full pl-9 pr-3 py-2.5 bg-stone-50 border border-stone-200/80 rounded-xl text-xs font-bold focus:outline-none focus:ring-1 focus:ring-primary"
                        value={regYear}
                        onChange={(e) => setRegYear(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {/* Make & model */}
                <div>
                  <label className="block text-[10px] font-extrabold text-stone-400 uppercase tracking-widest mb-1.5 pl-0.5">Marca e Modelo</label>
                  <div className="relative">
                    <Truck className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-stone-400" />
                    <input 
                      type="text" 
                      required
                      placeholder="Ex: Volkswagen California"
                      className="w-full pl-10 pr-3 py-2.5 bg-stone-50 border border-stone-200/80 rounded-xl text-xs font-bold focus:outline-none focus:ring-1 focus:ring-primary"
                      value={model}
                      onChange={(e) => setModel(e.target.value)}
                    />
                  </div>
                </div>

                {/* Categories selector buttons matching Image 5 custom cards */}
                <div>
                  <label className="block text-[10px] font-extrabold text-stone-400 uppercase tracking-widest mb-2 pl-0.5">Categoria</label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                    {[
                      { type: 'Campervan', label: 'Campervan', icon: '🚙' },
                      { type: 'Autocaravana', label: 'Autocaravana', icon: '🚐' },
                      { type: 'Transformada', label: 'Transformada', icon: '🏠' },
                      { type: 'Premium', label: 'Premium', icon: '⭐' }
                    ].map((item) => (
                      <button
                        key={item.type}
                        type="button"
                        onClick={() => setCategory(item.type as any)}
                        className={`flex flex-col items-center justify-center p-3 rounded-2xl border text-center transition-all cursor-pointer focus:outline-none active:scale-95 ${
                          category === item.type
                            ? 'bg-primary/5 border-primary ring-2 ring-primary/10 text-primary'
                            : 'bg-white border-stone-200 hover:bg-stone-50 text-stone-600'
                        }`}
                      >
                        <span className="text-xl mb-1">{item.icon}</span>
                        <span className="text-[10px] font-extrabold tracking-wide uppercase">{item.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Secure Alert Info Box */}
                <div className="border border-red-200/60 bg-red-50 text-red-800 p-4 rounded-2xl space-y-2 text-xs flex items-start gap-3">
                  <ShieldAlert className="w-5 h-5 text-red-650 shrink-0 mt-0.5" />
                  <div>
                    <h5 className="font-extrabold">Inspeção Obrigatória</h5>
                    <p className="leading-relaxed opacity-90 text-[11px] mt-0.5">
                      O veículo só ficará online após inspeção rigorosa da nossa equipa de mecânica para garantir a segurança de todos os utentes e viajantes.
                    </p>
                  </div>
                </div>

                {/* Button Submit vehicle */}
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-4 mt-2 bg-primary hover:bg-primary-container text-white rounded-xl font-bold transition-all shadow-md active:scale-98 text-sm flex items-center justify-center gap-2 cursor-pointer"
                >
                  {submitting ? (
                    <span>A ligar os motores...</span>
                  ) : (
                    <>
                      <span>Submeter Veículo</span>
                      <Sparkles className="w-4 h-4 text-white fill-current shrink-0 animate-bounce" />
                    </>
                  )}
                </button>

              </form>
            </div>

            {/* ==================== RIGHT POTENTIAL EARNINGS CHART PANEL (Image 5 Right) ==================== */}
            <div className="lg:col-span-5 space-y-6">
              
              <div className="bg-white rounded-3xl p-6 border border-stone-200/60 shadow-sm space-y-6">
                <div className="flex justify-between items-center pb-2 border-b border-stone-100">
                  <h3 className="text-lg font-black text-stone-900 font-sans tracking-tight">
                    Potencial de Ganhos
                  </h3>
                  <Wallet className="w-4.5 h-4.5 text-primary" />
                </div>

                {/* Interactive CSS Earnings circular presentation */}
                <div className="flex flex-col items-center justify-center py-4 relative">
                  
                  {/* Payout split chart circle */}
                  <div className="relative w-44 h-44 rounded-full flex items-center justify-center border-12 border-stone-100 p-1">
                    
                    {/* Progress indicator border */}
                    <svg className="absolute inset-0 w-full h-full -rotate-90">
                      <circle 
                        cx="88" 
                        cy="88" 
                        r="76" 
                        className="fill-none stroke-primary stroke-[12] stroke-dasharray-[477] stroke-dashoffset-[48]" // math: 90% path outline
                      />
                    </svg>

                    <div className="text-center">
                      <span className="text-3xl font-black text-primary">90%</span>
                      <p className="text-[10px] font-bold text-stone-400 uppercase tracking-widest pl-0.5 mt-0.5">Para ti</p>
                    </div>
                  </div>

                  {/* Chart Legends */}
                  <div className="flex justify-center gap-6 mt-6 text-[10px] font-bold uppercase tracking-wider">
                    <div className="flex items-center gap-2 text-primary">
                      <span className="w-3 h-3 rounded-full bg-primary" />
                      <span>Proprietário (90%)</span>
                    </div>
                    <div className="flex items-center gap-2 text-stone-400">
                      <span className="w-3 h-3 rounded-full bg-stone-100 border border-stone-200" />
                      <span>YoungRoad (10%)</span>
                    </div>
                  </div>
                </div>

                {/* Dynamic earnings estimator simulator (Immersive addon!) */}
                <div className="bg-stone-50 border border-stone-150 p-4 rounded-2xl space-y-3">
                  <span className="text-[10px] font-black text-stone-400 uppercase tracking-widest">Calculadora de Ganhos Anuais</span>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-semibold">
                      <span>Preço Diário Pretendido:</span>
                      <span className="font-bold text-primary">{dailyRate}€ / dia</span>
                    </div>
                    <input 
                      type="range" 
                      min="40" 
                      max="200" 
                      step="5"
                      className="w-full accent-primary cursor-pointer"
                      value={dailyRate}
                      onChange={(e) => setDailyRate(Number(e.target.value))}
                    />

                    <div className="flex justify-between text-xs font-semibold">
                      <span>Dias Alugados p/ Ano:</span>
                      <span className="font-bold text-stone-800">{daysPerYear} Dias</span>
                    </div>
                    <input 
                      type="range" 
                      min="10" 
                      max="120" 
                      step="5"
                      className="w-full accent-primary cursor-pointer"
                      value={daysPerYear}
                      onChange={(e) => setDaysPerYear(Number(e.target.value))}
                    />
                  </div>

                  <div className="border-t border-stone-200/50 pt-3 flex justify-between items-center text-xs">
                    <span className="font-medium text-stone-500">Estimativa Net Anual (90%):</span>
                    <span className="text-xl font-black text-primary">{ownerShare}€</span>
                  </div>
                </div>

                {/* Commission justification label */}
                <p className="text-stone-450 text-[11px] font-semibold text-center italic bg-stone-50/50 p-3.5 rounded-2xl border border-stone-100 leading-normal pl-4 pr-4">
                  "A nossa taxa de serviço de 10% cobre marketing de ponta, gestão inteligente e segura da plataforma e apoio ao cliente 24/7."
                </p>

                {/* Grid double badges */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-sky-50 border border-sky-100 text-sky-900 shadow-sm text-left">
                    <Wallet className="w-4.5 h-4.5 text-sky-700 shrink-0" />
                    <div>
                      <h4 className="text-[11px] font-black leading-tight">Pagamentos Seguros</h4>
                      <p className="text-[9px] text-sky-850 opacity-80 leading-none mt-0.5">Automáticos & Seguros</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5 p-3 rounded-2xl bg-sky-50 border border-sky-100 text-sky-900 shadow-sm text-left">
                    <Headphones className="w-4.5 h-4.5 text-sky-700 shrink-0" />
                    <div>
                      <h4 className="text-[11px] font-black leading-tight">Suporte Dedicado</h4>
                      <p className="text-[9px] text-sky-850 opacity-80 leading-none mt-0.5">Apoio 24/7 ao Dono</p>
                    </div>
                  </div>
                </div>

              </div>

            </div>

          </div>
        )}

      </div>
    </div>
  );
}
