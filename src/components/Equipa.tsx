import React from 'react';
import { TEAM_MEMBERS } from '../data';
import { ChevronRight, Heart, Shield, Landmark, Scale, AlertTriangle, Lightbulb, TrendingDown, Coins, Star, Navigation } from 'lucide-react';

export default function Equipa() {
  return (
    <div className="w-full bg-stone-50 min-h-screen py-10 text-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Academic Header Hero (Image 8 Top) */}
        <section className="relative overflow-hidden bg-stone-900 rounded-3xl p-8 text-white shadow-xl text-center flex flex-col justify-center items-center min-h-[340px]"
          style={{
            backgroundImage: `linear-gradient(rgba(0,0,0,0.6), rgba(0,0,0,0.75)), url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=1200')`,
            backgroundPosition: '50% 30%'
          }}
        >
          <div className="relative text-center max-w-2xl space-y-4 z-10">
            <span className="text-[10px] font-black text-primary bg-primary/10 px-3 py-1 rounded-full uppercase tracking-widest">
              DEGEIT • Universidade de Aveiro
            </span>
            <h1 className="text-3xl sm:text-5xl font-black font-sans leading-tight text-white tracking-tight">
              A tua estrada. <br className="sm:hidden" />
              A vossa história.
            </h1>
            <p className="text-stone-300 text-xs sm:text-sm font-semibold max-w-lg mx-auto leading-relaxed pt-1.5 pl-3 pr-3">
              A primeira plataforma all-in-one que democratiza as road trips em Portugal para a Geração Z e Millennials.
            </p>
          </div>
        </section>

        {/* Problem and Solution Cards (Image 8 Middle Grid) */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch pt-2">
          
          {/* Card: O Problema */}
          <div className="bg-red-50 border border-red-100 p-6 sm:p-8 rounded-3xl space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="p-3 bg-red-100 text-red-700 rounded-2xl w-fit">
                <TrendingDown className="w-5 h-5 stroke-[2.5]" />
              </div>
              <h3 className="text-lg font-black text-red-955 font-sans tracking-tight">O Problema</h3>
              <p className="text-red-900/80 text-xs sm:text-sm leading-relaxed pl-0.5">
                As road trips em autocaravanas são frequentemente inacessíveis para os jovens devido aos altos custos de aluguer, enquanto muitos proprietários deixam as suas carrinhas paradas a maior parte do ano, perdendo oportunidades de rendimento.
              </p>
            </div>
          </div>

          {/* Card: A Solução */}
          <div className="bg-orange-50 border border-orange-100 p-6 sm:p-8 rounded-3xl space-y-4 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="p-3 bg-orange-100 text-primary rounded-2xl w-fit">
                <Lightbulb className="w-5 h-5 stroke-[2.5]" />
              </div>
              <h3 className="text-lg font-black text-amber-955 font-sans tracking-tight">A Solução YoungRoad</h3>
              <p className="text-amber-900/80 text-xs sm:text-sm leading-relaxed pl-0.5">
                Atuamos como a ponte perfeita. Tornamos as viagens acessíveis para a juventude através de custos partilhados e processos simplificados, enquanto oferecemos aos proprietários uma forma segura e rentável de rentabilizar os seus veículos inativos.
              </p>
            </div>
          </div>

        </section>

        {/* Pilares Section (Image 8 Pillars Row) */}
        <section className="space-y-8 pt-4">
          <div className="text-center space-y-2">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight font-sans">
              Os Nossos Pilares
            </h2>
            <p className="text-stone-400 text-xs font-semibold pl-2 pr-2">
              A base funcional que torna a YoungRoad única e perfeitamente adaptada às necessidades da nossa comunidade.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            
            {/* Pilar 1 */}
            <div className="bg-white border border-stone-200 rounded-3xl p-6.5 shadow-xs space-y-4">
              <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-700 border border-sky-100 flex items-center justify-center">
                <Coins className="w-5 h-5 stroke-[2.5]" />
              </div>
              <h4 className="text-sm font-black text-stone-900 uppercase tracking-wider pl-0.5">Gestão Financeira Colaborativa</h4>
              <p className="text-stone-500 text-xs leading-relaxed pl-0.5">
                Divisão automática de custos de aluguer, combustível e portagens entre amigos. Sem stress, sem contas complicadas no final da viagem.
              </p>
            </div>

            {/* Pilar 2 */}
            <div className="bg-white border border-stone-200 rounded-3xl p-6.5 shadow-xs space-y-4">
              <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-100 flex items-center justify-center">
                <Star className="w-5 h-5 stroke-[2.5]" />
              </div>
              <h4 className="text-sm font-black text-stone-900 uppercase tracking-wider pl-0.5">Curadoria Inteligente</h4>
              <p className="text-stone-500 text-xs leading-relaxed pl-0.5">
                Recomendações personalizadas de spots, parques de campismo parceiros e descontos exclusivos em atividades locais para a nossa comunidade.
              </p>
            </div>

            {/* Pilar 3 */}
            <div className="bg-white border border-stone-200 rounded-3xl p-6.5 shadow-xs space-y-4">
              <div className="w-10 h-10 rounded-xl bg-orange-50 text-primary border border-orange-100 flex items-center justify-center">
                <Navigation className="w-5 h-5 stroke-[2.5]" />
              </div>
              <h4 className="text-sm font-black text-stone-900 uppercase tracking-wider pl-0.5">Otimização de Itinerários</h4>
              <p className="text-stone-500 text-xs leading-relaxed pl-0.5">
                Criação de rotas perfeitas baseadas no tempo disponível, orçamento e interesses do grupo, maximizando cada minuto da vossa aventura.
              </p>
            </div>

          </div>
        </section>

        {/* Core Team bios (Image 8 Profiles Footer) */}
        <section className="space-y-8 pt-4">
          <div className="text-center space-y-2 border-t border-stone-200 pt-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-stone-900 tracking-tight font-sans">
              A Nossa Equipa
            </h2>
            <p className="text-primary text-xs font-bold uppercase tracking-wider">
              DEGEIT • Universidade de Aveiro
            </p>
            <p className="text-stone-500 text-xs sm:text-sm font-medium italic max-w-xl mx-auto leading-relaxed pl-4 pr-4">
              "Somos um grupo de estudantes universitários que sentiu na pele a dificuldade de planear uma viagem acessível com amigos. Por isso, criamos a YoungRoad."
            </p>
          </div>

          {/* Five blocks in a beautiful responsive flex layout */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 justify-center items-stretch">
            {TEAM_MEMBERS.map((member, idx) => (
              <div 
                key={idx}
                className="bg-white rounded-2.5xl p-5 border border-stone-200/70 shadow-xs flex flex-col items-center justify-center text-center space-y-3 transition-transform duration-300 hover:scale-[1.03]"
              >
                {/* Photo profile container */}
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-stone-100 shadow-xs scale-105 shrink-0 select-none">
                  <img 
                    src={member.avatar} 
                    alt={member.name}
                    loading="lazy"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>

                <div className="space-y-0.5">
                  <h4 className="font-extrabold text-xs text-stone-900 leading-tight font-sans">
                    {member.name}
                  </h4>
                  <p className="text-[10px] text-stone-400 font-semibold leading-normal min-h-[30px] flex items-center justify-center">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
