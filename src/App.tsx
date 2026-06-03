import React, { useState } from 'react';
import { User as UserType } from './types';
import LoginRegister from './components/LoginRegister';
import Dashboard from './components/Dashboard';
import Alugar from './components/Alugar';
import Disponibilizar from './components/Disponibilizar';
import Pacotes from './components/Pacotes';
import Viagem from './components/Viagem';
import Suporte from './components/Suporte';
import Equipa from './components/Equipa';
import { Compass, Menu, X, LogOut, User, MapPin, Sparkles, Navigation } from 'lucide-react';

export default function App() {
  const [currentUser, setCurrentUser] = useState<UserType | null>(null);
  const [activeTab, setActiveTab] = useState<string>('home');
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);

  // Authentication helper
  const handleLoginSuccess = (userData: { name: string; email: string; phone?: string; avatarUrl?: string }) => {
    setCurrentUser({
      name: userData.name,
      email: userData.email,
      phone: userData.phone,
      avatarUrl: userData.avatarUrl,
      isLoggedIn: true,
    });
    setActiveTab('home');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setActiveTab('home');
    setShowProfileDropdown(false);
    setShowMobileMenu(false);
  };

  // Guard routing: if user is not logged in, enforce Login view first
  if (!currentUser) {
    return <LoginRegister onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen bg-stone-50 flex flex-col font-sans text-stone-800">
      
      {/* ==================== UPPER APP HEADER (Image 2 Top) ==================== */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-stone-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
          
          {/* Logo brand */}
          <button 
            onClick={() => { setActiveTab('home'); setShowMobileMenu(false); }}
            className="flex items-center gap-2 font-display text-2xl font-black text-primary focus:outline-none cursor-pointer"
          >
            <Compass className="w-7 h-7 stroke-[2.5]" />
            <span>YoungRoad</span>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-1.5">
            {[
              { id: 'alugar', label: 'Alugar' },
              { id: 'disponibilizar', label: 'Disponibilizar' },
              { id: 'pacotes', label: 'Pacotes' },
              { id: 'viagem', label: 'A Tua Viagem' },
              { id: 'suporte', label: 'Suporte' },
              { id: 'equipa', label: 'Equipa DEGEIT' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-2 text-xs font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'text-primary bg-primary/10 font-black'
                    : 'text-stone-500 hover:text-stone-900 font-bold hover:bg-stone-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          {/* Right Profile Bar */}
          <div className="flex items-center gap-3">
            
            {/* Quick welcome indicator */}
            <div className="hidden sm:flex flex-col text-right">
              <span className="text-[10px] font-black text-stone-400 uppercase tracking-widest leading-none">Aventureiro</span>
              <span className="text-xs font-extrabold text-stone-850 mt-0.5 leading-none">{currentUser.name}</span>
            </div>

            {/* Profile Avatar trigger */}
            <div className="relative">
              <button 
                onClick={() => setShowProfileDropdown(!showProfileDropdown)}
                className="w-10 h-10 rounded-full overflow-hidden border-2 border-stone-200/60 shadow-xs hover:border-primary transition-colors focus:outline-none cursor-pointer scale-105"
              >
                <img 
                  src={currentUser.avatarUrl || 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200'}
                  alt={currentUser.name}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </button>

              {/* Profile dropdown */}
              {showProfileDropdown && (
                <div className="absolute right-0 mt-2.5 w-52 bg-white rounded-2xl border border-stone-200 shadow-xl py-2 z-50 text-xs animate-fade-in text-stone-800">
                  <div className="px-4 py-2.5 border-b border-stone-100 flex flex-col">
                    <span className="font-extrabold text-stone-900 truncate">{currentUser.name}</span>
                    <span className="text-[10px] text-stone-400 font-medium truncate mt-0.5">{currentUser.email}</span>
                  </div>
                  
                  <button 
                    onClick={() => { setActiveTab('viagem'); setShowProfileDropdown(false); }}
                    className="w-full px-4 py-2.5 text-left font-bold text-stone-600 hover:bg-stone-50 hover:text-primary transition-colors flex items-center gap-2 cursor-pointer"
                  >
                    <Navigation className="w-4 h-4" />
                    <span>A Minha Viagem</span>
                  </button>

                  <button 
                    onClick={handleLogout}
                    className="w-full px-4 py-2.5 text-left font-black text-red-600 hover:bg-red-50 transition-colors flex items-center gap-2 border-t border-stone-100 mt-1 cursor-pointer"
                  >
                    <LogOut className="w-4 h-4 stroke-[2.5]" />
                    <span>Sair da Aventura</span>
                  </button>
                </div>
              )}
            </div>

            {/* Mobile menu toggle */}
            <button 
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="md:hidden p-2 text-stone-500 hover:text-stone-900 hover:bg-stone-100 rounded-xl focus:outline-none cursor-pointer"
            >
              {showMobileMenu ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>

          </div>

        </div>

        {/* Mobile menu navigation drawer */}
        {showMobileMenu && (
          <div className="md:hidden border-t border-stone-200 bg-white px-4 py-3 space-y-1.5 animate-fade-in shadow-lg">
            {[
              { id: 'alugar', label: 'Alugar Campervans' },
              { id: 'disponibilizar', label: 'Disponibilizar Carro' },
              { id: 'pacotes', label: 'Pacotes Turísticos' },
              { id: 'viagem', label: 'A Tua Viagem / Chave' },
              { id: 'suporte', label: 'Suporte Assistente AI' },
              { id: 'equipa', label: 'Equipa DEGEIT UA' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => { setActiveTab(tab.id); setShowMobileMenu(false); }}
                className={`w-full px-4 py-3 text-left text-xs font-bold uppercase tracking-wider rounded-xl transition-all cursor-pointer ${
                  activeTab === tab.id
                    ? 'text-primary bg-primary/10'
                    : 'text-stone-600 hover:bg-stone-50'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ==================== CORE ROUTED VIEWS CANVAS ==================== */}
      <main className="flex-1">
        {activeTab === 'home' && <Dashboard onNavigate={(tab) => setActiveTab(tab)} />}
        {activeTab === 'alugar' && <Alugar />}
        {activeTab === 'disponibilizar' && <Disponibilizar />}
        {activeTab === 'pacotes' && <Pacotes />}
        {activeTab === 'viagem' && <Viagem />}
        {activeTab === 'suporte' && <Suporte />}
        {activeTab === 'equipa' && <Equipa />}
      </main>

      {/* ==================== FOOTER (Image 2 Bottom info) ==================== */}
      <footer className="bg-stone-100 border-t border-stone-250/50 py-10 text-xs text-stone-500 font-medium text-center sm:text-left shrink-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6 sm:space-y-0 sm:flex sm:items-center sm:justify-between">
          
          <div className="space-y-1.5 pl-1.5">
            <div className="flex items-center gap-1.5 justify-center sm:justify-start text-stone-800 font-display text-sm font-semibold">
              <Compass className="w-5 h-5 text-primary" />
              <span>YoungRoad</span>
            </div>
            <p className="pl-0.5">© 2026 YoungRoad. A tua estrada. A vossa história.</p>
          </div>

          {/* Small footer navigation elements */}
          <div className="flex flex-wrap justify-center sm:justify-end gap-x-6 gap-y-2 pr-1.5">
            <a 
              href="https://facebook.com" 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-stone-900 transition-colors"
            >
              Facebook
            </a>
            <a 
              href="https://instagram.com" 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-stone-900 transition-colors"
            >
              Instagram
            </a>
            <a 
              href="https://tiktok.com" 
              target="_blank" 
              rel="noreferrer" 
              className="hover:text-stone-900 transition-colors"
            >
              TikTok
            </a>
            <button 
              onClick={() => setActiveTab('suporte')}
              className="hover:text-stone-900 transition-colors cursor-pointer"
            >
              Suporte
            </button>
            <button 
              onClick={() => alert('Termos de privacidade YoungRoad: Os teus dados de localização de viagens estão encriptados e seguros localmente.')}
              className="hover:text-stone-900 transition-colors cursor-pointer"
            >
              Privacidade
            </button>
            <button 
              onClick={() => alert('Termos e condições: Ao usar os serviços YoungRoad, declaras possuir carta tipo B em conformidade.')}
              className="hover:text-stone-900 transition-colors cursor-pointer"
            >
              Termos
            </button>
          </div>

        </div>
      </footer>

    </div>
  );
}
