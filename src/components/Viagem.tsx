import React, { useState } from 'react';
import { ACHIEVEMENTS } from '../data';
import { Unlock, Lock, CreditCard, Sparkles, Plus, Wallet, Award, CheckCircle, Shield, QrCode, RefreshCw } from 'lucide-react';

export default function Viagem() {
  const [balance, setBalance] = useState(245.50);
  const [doorLocked, setDoorLocked] = useState(true);
  const [unlockState, setUnlockState] = useState<'locked' | 'unlocking' | 'unlocked'>('locked');
  
  // Wallet Interaction states
  const [showAddFundsModal, setShowAddFundsModal] = useState(false);
  const [fundsAmount, setFundsAmount] = useState('50');
  const [showQRModal, setShowQRModal] = useState(false);
  const [scannerSuccess, setScannerSuccess] = useState(false);
  
  // Achievement inspect states
  const [activeAchievement, setActiveAchievement] = useState<typeof ACHIEVEMENTS[0] | null>(null);

  const handleUnlockToggle = () => {
    if (!doorLocked) {
      // Re-lock
      setDoorLocked(true);
      setUnlockState('locked');
      return;
    }

    setUnlockState('unlocking');
    setTimeout(() => {
      setUnlockState('unlocked');
      setDoorLocked(false);
    }, 1800);
  };

  const handleAddFunds = (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = parseFloat(fundsAmount);
    if (!isNaN(parsed) && parsed > 0) {
      setBalance(prev => prev + parsed);
      setShowAddFundsModal(false);
    }
  };

  const handleSimulateQRScan = () => {
    setScannerSuccess(true);
    setTimeout(() => {
      if (balance >= 25) {
        setBalance(prev => prev - 25);
      }
      setShowQRModal(false);
      setScannerSuccess(false);
      alert('Pagamento de 25.00€ efetuado com sucesso via carteira dividida do grupo! Saldo líquido deduzido.');
    }, 1500);
  };

  return (
    <div className="w-full bg-stone-50 min-h-screen py-8 text-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title Header */}
        <div className="mb-8 pl-1">
          <h1 className="text-3xl sm:text-4xl font-black text-stone-900 font-sans tracking-tight leading-none">
            A Tua Viagem
          </h1>
          <p className="text-stone-400 text-sm font-semibold mt-1">
            Gerência a tua estadia na van e a tua carteira digital.
          </p>
        </div>

        {/* Chave + Wallet Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-8 items-stretch">
          
          {/* ==================== LEFT DIGITAL KEY (Image 6 Left) ==================== */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-stone-200/60 shadow-sm flex flex-col justify-between">
            <div className="pb-3 border-b border-stone-100">
              <h3 className="text-lg font-black text-stone-900 font-sans tracking-tight">Chave Digital</h3>
              <p className="text-xs text-stone-400 font-bold uppercase tracking-wider mt-0.5">Aproxima-te da van para destrancar.</p>
            </div>

            {/* Tap-to-unlock Button center widget */}
            <div className="py-8 flex flex-col items-center justify-center">
              <button 
                onClick={handleUnlockToggle}
                className={`w-44 h-44 rounded-full flex flex-col items-center justify-center border-8 shadow-xl transition-all duration-500 cursor-pointer focus:outline-none shrink-0 ${
                  unlockState === 'locked' 
                    ? 'bg-teal-800 border-teal-700/50 hover:bg-teal-700 ring-8 ring-teal-900/10 active:scale-95 text-white' 
                    : unlockState === 'unlocking'
                      ? 'bg-amber-600 border-amber-500/50 text-white ring-8 ring-amber-500/10 animate-pulse'
                      : 'bg-emerald-600 border-emerald-500/50 hover:bg-emerald-500 ring-8 ring-emerald-500/10 text-white'
                }`}
              >
                <div className="w-14 h-14 bg-white/95 rounded-full flex items-center justify-center text-teal-850 shadow-md mb-2 transition-transform duration-300">
                  {unlockState === 'locked' && <Lock className="w-6 h-6 text-teal-800 stroke-[2.5]" />}
                  {unlockState === 'unlocking' && <RefreshCw className="w-6 h-6 text-amber-600 stroke-[2.5] animate-spin" />}
                  {unlockState === 'unlocked' && <Unlock className="w-6 h-6 text-emerald-600 stroke-[2.5]" />}
                </div>

                <span className="text-xs font-black uppercase tracking-widest leading-none">
                  {unlockState === 'locked' && 'Tocar para Abrir'}
                  {unlockState === 'unlocking' && 'A destrancar...'}
                  {unlockState === 'unlocked' && 'Destrancada'}
                </span>
                <span className="text-[9px] font-bold uppercase tracking-widest text-stone-205/85 mt-1 leading-none">
                  {unlockState === 'locked' && 'Conectado à Van #402'}
                  {unlockState === 'unlocking' && 'Bluetooth Ativo'}
                  {unlockState === 'unlocked' && 'Trancar de novo'}
                </span>
              </button>
            </div>

            <div className="border-t border-stone-100 pt-3.5 text-center text-[10px] uppercase font-bold tracking-wider text-stone-400 flex items-center justify-center gap-1.5">
              <Shield className="w-4 h-4 text-stone-400" />
              <span>Criptografia de ponta a ponta ativa via BLE</span>
            </div>
          </div>

          {/* ==================== RIGHT WALLET PANEL (Image 6 Right) ==================== */}
          <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-stone-200/60 shadow-sm flex flex-col justify-between space-y-6">
            <div className="pb-3 border-b border-stone-100 flex justify-between items-center">
              <h3 className="text-lg font-black text-stone-900 font-sans tracking-tight">Carteira</h3>
              <CreditCard className="w-4.5 h-4.5 text-primary" />
            </div>

            {/* Balance area */}
            <div className="space-y-1.5">
              <span className="text-[9px] font-black text-stone-400 tracking-widest uppercase">SALDO DO DEPARTAMENTO</span>
              <div className="flex items-baseline gap-1.5 leading-none">
                <span className="text-4xl font-black text-stone-900">€ {balance.toFixed(2).replace('.', ',')}</span>
                <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest bg-emerald-50 px-1.5 py-0.5 rounded-md">Ativo</span>
              </div>
              <p className="text-[10px] text-stone-450 font-bold pl-0.5 uppercase tracking-wider">Fundos de Alimentação & portagens do grupo</p>
            </div>

            {/* Split actions buttons */}
            <div className="space-y-3">
              <button 
                onClick={() => setShowQRModal(true)}
                className="w-full flex items-center justify-center gap-2 py-3.5 bg-primary hover:bg-primary-container text-white rounded-xl font-bold transition-all shadow-md text-xs cursor-pointer"
              >
                <QrCode className="w-4.5 h-4.5" />
                <span>Pagar com QR Code</span>
              </button>

              <button 
                onClick={() => setShowAddFundsModal(true)}
                className="w-full py-3 bg-white hover:bg-stone-50 text-primary border border-primary rounded-xl font-bold transition-all text-xs cursor-pointer"
              >
                + Adicionar Fundos
              </button>
            </div>
          </div>

        </div>

        {/* ==================== PONTOS DE AVENTURA MODULE (Image 6 bottom) ==================== */}
        <section className="bg-white rounded-3xl p-6 border border-stone-200/60 shadow-sm space-y-6">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-b border-stone-100 pb-4 gap-4">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-amber-500 stroke-[2.5]" />
              <h3 className="text-lg font-black text-stone-900 font-sans tracking-tight">Pontos de Aventura</h3>
            </div>
            
            {/* Simple progress metric */}
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-black text-amber-600">1,250</span>
              <span className="text-[10px] text-stone-400 font-bold uppercase tracking-wider">pts</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            
            {/* Progress segment */}
            <div className="md:col-span-5 space-y-3 pl-1 pr-1">
              <div className="w-full bg-stone-100 h-3 rounded-full overflow-hidden border border-stone-200">
                <div className="bg-amber-500 h-full w-[83%] rounded-full shadow-inner animate-[progress_1s_ease-out_forwards]" /> {/* 1250/1500 limit */}
              </div>
              <p className="text-xs text-stone-500 font-bold text-center sm:text-left leading-normal">
                ⭐ Estás a 250 pontos da próxima recompensa! (Desconto de 15% em parceiro local)
              </p>
            </div>

            {/* Achievements slider area */}
            <div className="md:col-span-7 bg-stone-50 p-4 rounded-2xl border border-stone-200/50">
              <span className="text-[10px] font-black text-stone-400 uppercase tracking-widest block mb-4">Conquistas Recentes</span>
              
              <div className="grid grid-cols-3 gap-3">
                {ACHIEVEMENTS.map((ach) => (
                  <button
                    key={ach.id}
                    onClick={() => setActiveAchievement(ach)}
                    className={`flex flex-col items-center justify-center p-3 rounded-xl border text-center transition-all cursor-pointer focus:outline-none hover:scale-102 ${
                      ach.unlocked
                        ? 'bg-white border-amber-200/80 text-stone-850 shadow-sm'
                        : 'bg-stone-100/50 border-stone-200/60 text-stone-400'
                    }`}
                  >
                    {/* Badge circle with icon */}
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl mb-2 border ${
                      ach.unlocked 
                        ? 'bg-[#14b8a6]/10 border-[#0d9488]/30 shadow-sm text-[#0d9488]' 
                        : 'bg-stone-200/60 border-stone-300 text-stone-400'
                    }`}>
                      {ach.unlocked ? ach.icon : '🔒'}
                    </div>

                    <h5 className="text-[10px] font-black leading-tight line-clamp-1">{ach.title}</h5>
                    <span className="text-[8px] font-bold text-stone-400 uppercase tracking-wider mt-0.5">
                      {ach.unlocked ? 'Desbloqueada' : 'Bloqueada'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

          </div>
        </section>

      </div>

      {/* WALLET ADD FUNDS MODAL */}
      {showAddFundsModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl relative text-stone-800 border border-stone-100">
            <button 
              onClick={() => setShowAddFundsModal(false)}
              className="absolute right-4 top-4 text-stone-400 hover:text-stone-600 font-bold"
            >
              ✕
            </button>

            <h3 className="text-lg font-black text-stone-900 font-sans mb-1">Adicionar Saldo à Viagem</h3>
            <p className="text-xs text-stone-500 mb-4 leading-normal">Carrega fundos partilhados de forma rápida para o teu portfólio de grupo.</p>

            <form onSubmit={handleAddFunds} className="space-y-4">
              <div>
                <label className="block text-[9px] font-black text-stone-400 uppercase tracking-widest mb-1.5 pl-0.5">Quantia (€)</label>
                <input 
                  type="number" 
                  min="5" 
                  max="500" 
                  required
                  placeholder="Ex: 50"
                  className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl font-bold text-sm text-stone-850"
                  value={fundsAmount}
                  onChange={(e) => setFundsAmount(e.target.value)}
                />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddFundsModal(false)}
                  className="py-2.5 bg-stone-150 text-stone-700 rounded-lg text-xs font-bold hover:bg-stone-200 transition-all"
                >
                  Cancelar
                </button>
                <button
                  type="submit"
                  className="py-2.5 bg-primary hover:bg-primary-container text-white rounded-lg text-xs font-bold transition-all shadow-md"
                >
                  Confirmar Depósito
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* QR SCANNER SIMULATOR MODAL */}
      {showQRModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md">
          <div className="bg-stone-950 text-white rounded-3xl p-6 w-full max-w-sm shadow-2xl relative border border-white/10 text-center space-y-4">
            <div>
              <h3 className="text-sm font-black uppercase tracking-widest text-stone-200">Terminal QR de Pagamentos</h3>
              <p className="text-[10px] text-stone-400 font-semibold mt-0.5">Simulação de scanner no parceiro de conveniência</p>
            </div>

            {/* Simulating QR lens scanning visual target */}
            <div className="relative aspect-square w-48 mx-auto border-3 border-teal-500 rounded-2xl flex items-center justify-center overflow-hidden">
              <div className="absolute inset-x-2 h-0.5 bg-teal-400 animate-[bar_2.5s_infinite_linear] top-1/2 shadow-lg shadow-teal-500"></div>
              
              {/* QR Dummy vector representation */}
              <div className="w-36 h-36 border-4 border-stone-200 p-2 rounded-lg opacity-85">
                <div className="grid grid-cols-3 gap-1.5 h-full w-full">
                  <div className="bg-stone-200 rounded-sm"></div>
                  <div className="bg-stone-200 rounded-sm"></div>
                  <div className="bg-transparent rounded-sm"></div>
                  <div className="bg-transparent rounded-sm"></div>
                  <div className="bg-stone-200 rounded-sm"></div>
                  <div className="bg-stone-200 rounded-sm"></div>
                  <div className="bg-stone-200 rounded-sm"></div>
                  <div className="bg-transparent rounded-sm"></div>
                  <div className="bg-stone-200 rounded-sm"></div>
                </div>
              </div>
            </div>

            <p className="text-[11px] text-stone-405 leading-relaxed pl-3 pr-3">
              Aproxima-te do terminal de pagamento do restaurante ou posto de abastecimento para validar a transação de 25,00€.
            </p>

            <div className="grid grid-cols-2 gap-2 text-xs font-bold">
              <button 
                onClick={() => setShowQRModal(false)}
                className="py-2.5 bg-stone-800 text-stone-300 rounded-lg hover:bg-stone-750 transition-all cursor-pointer"
              >
                Voltar
              </button>
              <button 
                onClick={handleSimulateQRScan}
                className="py-2.5 bg-teal-600 hover:bg-teal-500 text-white rounded-lg transition-all shadow-md shadow-teal-500/10 cursor-pointer"
              >
                Simular Leitura
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ACHIEVEMENT POPUP */}
      {activeAchievement && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl relative text-stone-800 border-t-8 border-amber-500">
            <button 
              onClick={() => setActiveAchievement(null)}
              className="absolute right-4 top-4 text-stone-400 hover:text-stone-600 font-bold"
            >
              ✕
            </button>

            <div className="text-center space-y-3">
              <div className="w-16 h-16 bg-amber-50 text-primary rounded-full border border-amber-200 flex items-center justify-center text-3xl mx-auto shadow-sm">
                {activeAchievement.unlocked ? activeAchievement.icon : '🔒'}
              </div>

              <div>
                <span className="text-[9px] font-black text-stone-450 uppercase tracking-widest pl-0.5">DETALHES DA CONQUISTA</span>
                <h4 className="text-base font-black text-stone-900 font-sans mt-0.5">{activeAchievement.title}</h4>
              </div>

              <p className="text-xs text-stone-500 leading-normal pl-4 pr-4">{activeAchievement.description}</p>

              <div className="p-3 rounded-2xl bg-stone-50 text-[10px] font-bold text-stone-600 uppercase tracking-wider border">
                {activeAchievement.unlocked 
                  ? 'Recompensa desbloqueada: Código "EXPLORA15" ativo na carteira.' 
                  : 'Para desbloquear: Viaja para o Algarve e faz check-in no mapa.'}
              </div>

              <button 
                onClick={() => setActiveAchievement(null)}
                className="px-6 py-2 bg-stone-900 hover:bg-stone-800 text-white rounded-xl text-xs font-bold w-full transition-all cursor-pointer"
              >
                Confirmar
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
