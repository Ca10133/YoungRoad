import React, { useState } from 'react';
import { User, Eye, EyeOff, Mail, Lock, Phone, UserCheck, Sparkles, Compass } from 'lucide-react';

interface LoginRegisterProps {
  onLoginSuccess: (user: { name: string; email: string; phone?: string; avatarUrl?: string }) => void;
}

export default function LoginRegister({ onLoginSuccess }: LoginRegisterProps) {
  const [isRegistering, setIsRegistering] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);
  const [showForgotModal, setShowForgotModal] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      setErrorMsg('Por favor preencha todos os campos.');
      return;
    }
    // Simulate login
    if (email.toLowerCase().includes('catarina') || email === 'catarinaribau2002@gmail.com') {
      onLoginSuccess({
        name: 'Catarina Ribau',
        email: 'catarinaribau2002@gmail.com',
        phone: '912 345 678',
        avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
      });
    } else {
      // General user
      const readableName = email.split('@')[0];
      const capitalized = readableName.charAt(0).toUpperCase() + readableName.slice(1);
      onLoginSuccess({
        name: capitalized || 'Aventureiro',
        email: email,
        phone: '910 000 000',
        avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
      });
    }
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !password) {
      setErrorMsg('Por favor preencha Nome, Email e Palavra-passe.');
      return;
    }
    onLoginSuccess({
      name,
      email,
      phone: phone || undefined,
      avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    });
  };

  const handleQuickLoginCatarina = () => {
    onLoginSuccess({
      name: 'Catarina Ribau',
      email: 'catarinaribau2002@gmail.com',
      phone: '912 345 678',
      avatarUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    });
  };

  const handleQuickLoginGuest = () => {
    onLoginSuccess({
      name: 'Explorador Convidado',
      email: 'convidado@youngroad.pt',
      phone: '919 888 777',
      avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
    });
  };

  return (
    <div 
      className="relative min-h-screen w-full flex items-center justify-center p-4 bg-cover bg-center transition-all duration-700" 
      style={{ 
        backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.3), rgba(0, 0, 0, 0.4)), url('https://images.unsplash.com/photo-1542152882-f5ce9ec19ef6?auto=format&fit=crop&q=80&w=1920')`
      }}
      id="login-bg-container"
    >
      {/* Background glass overlay */}
      <div className="absolute inset-0 bg-stone-900/15 backdrop-blur-[2px]"></div>

      <div className="relative w-full max-w-md bg-stone-50/95 shadow-2xl rounded-3xl p-8 border border-white/60 text-stone-800 transition-all duration-500 transform hover:scale-[1.01] flex flex-col items-center">
        
        {/* LOGO TITLE */}
        <h1 className="text-4xl font-extrabold tracking-tight text-primary mt-2 mb-1 drop-shadow-sm font-display flex items-center gap-1.5">
          <Compass className="w-9 h-9 stroke-[2.5] text-primary animate-pulse" />
          YoungRoad
        </h1>
        
        <p className="text-stone-500 text-sm font-medium text-center mb-6 max-w-xs leading-relaxed">
          {isRegistering 
            ? 'Regista-te para começares a planear a tua road trip perfeita com amigos.' 
            : 'A tua estrada começa aqui. Entra na tua conta para continuar a aventura.'}
        </p>

        {errorMsg && (
          <div className="w-full bg-red-100 text-red-800 p-3 rounded-xl text-xs font-semibold mb-4 text-center border border-red-200">
            {errorMsg}
          </div>
        )}

        {/* INPUT FORMS */}
        {!isRegistering ? (
          <form className="w-full space-y-4" onSubmit={handleLogin}>
            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1.5 pl-1">
                Email ou Telemóvel
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-stone-400" />
                <input
                  type="text"
                  required
                  placeholder="ex: aventureiro@youngroad.pt"
                  className="w-full pl-10 pr-4 py-3 bg-stone-100/80 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-sm font-medium"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setErrorMsg(''); }}
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5 pl-1 pr-1">
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider">
                  Password
                </label>
                <button
                  type="button"
                  onClick={() => setShowForgotModal(true)}
                  className="text-xs text-sky-700 hover:underline font-semibold"
                >
                  Esqueceste-te?
                </button>
              </div>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-stone-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••"
                  className="w-full pl-10 pr-10 py-3 bg-stone-100/80 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-sm font-medium"
                  value={password}
                  onChange={(e) => { setPassword(e.target.value); setErrorMsg(''); }}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-600 focus:outline-none"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-4 bg-primary hover:bg-primary-container text-white py-3.5 rounded-xl font-bold transition-all shadow-md active:scale-[0.98] cursor-pointer"
            >
              Entrar na Aventura
            </button>
          </form>
        ) : (
          <form className="w-full space-y-3.5" onSubmit={handleRegister}>
            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1 pl-1">
                Nome Completo
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-stone-400" />
                <input
                  type="text"
                  required
                  placeholder="ex: Catarina Ribau"
                  className="w-full pl-10 pr-4 py-2.5 bg-stone-100/80 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-sm font-medium"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1 pl-1">
                Email
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-stone-400" />
                <input
                  type="email"
                  required
                  placeholder="ex: aventureira@youngroad.pt"
                  className="w-full pl-10 pr-4 py-2.5 bg-stone-100/80 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-sm font-medium"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1 pl-1">
                Telemóvel (Opcional)
              </label>
              <div className="relative">
                <Phone className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-stone-400" />
                <input
                  type="tel"
                  placeholder="ex: 912 345 678"
                  className="w-full pl-10 pr-4 py-2.5 bg-stone-100/80 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-sm font-medium"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1 pl-1">
                Palavra-passe
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-stone-400" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="Cria uma palavra-passe forte"
                  className="w-full pl-10 pr-10 py-2.5 bg-stone-100/80 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-primary/30 focus:border-primary transition-all text-sm font-medium"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 focus:outline-none"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-3 bg-primary hover:bg-primary-container text-white py-3 rounded-xl font-bold transition-all shadow-md active:scale-[0.98] cursor-pointer"
            >
              Registar e Iniciar Viagem
            </button>
          </form>
        )}

        {/* FORUM SWITCHER */}
        <div className="w-full border-t border-stone-200/60 my-5 pt-4 text-center">
          <p className="text-stone-500 text-sm font-medium">
            {!isRegistering ? (
              <>
                Novo por aqui?{' '}
                <button
                  onClick={() => { setIsRegistering(true); setErrorMsg(''); }}
                  className="font-bold text-primary hover:underline"
                >
                  Criar Conta
                </button>
              </>
            ) : (
              <>
                Já tens conta?{' '}
                <button
                  onClick={() => { setIsRegistering(false); setErrorMsg(''); }}
                  className="font-bold text-primary hover:underline"
                >
                  Entrar
                </button>
              </>
            )}
          </p>
        </div>

        {/* QUICK LOGINS (EXTREME EASE OF USE) */}
        <div className="w-full space-y-2.5 mt-2">
          <div className="flex items-center gap-2">
            <span className="h-px bg-stone-200 flex-1"></span>
            <span className="text-[10px] font-bold text-stone-400 uppercase tracking-wider">Acesso de Teste</span>
            <span className="h-px bg-stone-200 flex-1"></span>
          </div>

          <button
            onClick={handleQuickLoginCatarina}
            className="w-full flex items-center justify-center gap-2 py-2 px-3 bg-indigo-50 hover:bg-indigo-100 text-indigo-900 border border-indigo-200/60 rounded-xl text-xs font-semibold transition-all active:scale-[0.98] cursor-pointer"
          >
            <UserCheck className="w-4 h-4 stroke-[2.5]" />
            <span>Entrar como Catarina Ribau (Equipa)</span>
            <Sparkles className="w-3.5 h-3.5 fill-indigo-200 text-indigo-700 ml-0.5 animate-bounce" />
          </button>

          <button
            onClick={handleQuickLoginGuest}
            className="w-full py-2 px-3 bg-stone-100 hover:bg-stone-200 text-stone-700 rounded-xl text-xs font-semibold transition-all cursor-pointer"
          >
            Explorar como Convidado
          </button>
        </div>
      </div>

      {/* FORGOT PASSWORD MODAL */}
      {showForgotModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl relative text-stone-800">
            <h3 className="text-lg font-bold text-stone-900 mb-2">Recuperar Palavra-passe</h3>
            
            {!forgotSent ? (
              <>
                <p className="text-xs text-stone-500 mb-4 leading-relaxed">
                  Insere o teu email registado e enviaremos um link de reposição imediatamente para continuares seguro.
                </p>
                <input
                  type="email"
                  placeholder="ex: aventureiro@youngroad.pt"
                  required
                  className="w-full p-3 bg-stone-100 border border-stone-200 rounded-xl text-sm mb-4 focus:outline-none"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                />
                <div className="flex justify-end gap-2 text-xs font-semibold">
                  <button
                    onClick={() => { setShowForgotModal(false); setForgotSent(false); }}
                    className="px-4 py-2 bg-stone-100 text-stone-600 rounded-lg hover:bg-stone-200 transition-all"
                  >
                    Fechar
                  </button>
                  <button
                    onClick={() => { if (forgotEmail) setForgotSent(true); }}
                    className="px-4 py-2 bg-primary text-white rounded-lg hover:bg-primary-container transition-all"
                  >
                    Enviar Link
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center py-4">
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-green-600 text-xl font-bold">✓</span>
                </div>
                <p className="text-sm font-bold text-stone-900 mb-1">Email enviado!</p>
                <p className="text-xs text-stone-500 mb-5 leading-normal">
                  Verifica a tua caixa de correio ({forgotEmail}) para redefinir a tua password.
                </p>
                <button
                  onClick={() => { setShowForgotModal(false); setForgotSent(false); setForgotEmail(''); }}
                  className="px-6 py-2 bg-stone-900 text-white rounded-xl text-xs font-bold hover:bg-stone-800 transition-all w-full"
                >
                  OK, percebido
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
