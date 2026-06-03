import React, { useState, useRef, useEffect } from 'react';
import { HelpCircle, Shield, ShieldAlert, Calendar, BookOpen, Send, Paperclip, PhoneCall, CheckCircle, Headphones } from 'lucide-react';
import { ChatMessage } from '../types';

export default function Suporte() {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      sender: 'assistant',
      text: 'Olá aventureiro! 👋 Bem-vindo ao suporte da YoungRoad. Sou o teu assistente virtual. Como te posso ajudar a colocar a tua carrinha na estrada hoje?',
      timestamp: 'Hoje, 10:42',
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [showEmergencyModal, setShowEmergencyModal] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    // 1. Add user message
    const timestamp = new Date().toLocaleTimeString('pt-PT', { hour: '2-digit', minute: '2-digit' });
    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: 'user',
      text: textToSend,
      timestamp: `Hoje, ${timestamp}`,
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // 2. Simulate smart assistant answer router
    setTimeout(() => {
      let botResponse = 'Obrigado pela mensagem! Entendi a tua dúvida. Um dos nossos especialistas de suporte humano da YoungRoad entrará na conversa para te apoiar em detalhe, ou podes rever a secção de FAQs.';
      const msgLower = textToSend.toLowerCase();

      if (msgLower.includes('caução') || msgLower.includes('caucao') || msgLower.includes('depósito')) {
        botResponse = 'A caução para o aluguer na YoungRoad é de 500€, retida temporariamente no teu cartão de débito/crédito no momento de pick-up. O valor é desbloqueado totalmente nas 48h seguintes à entrega da van sem incidentes.';
      } else if (msgLower.includes('reserva') || msgLower.includes('alterar') || msgLower.includes('data')) {
        botResponse = 'Perfeito, percebo que precisas de ajustar a tua reserva. Para alterar datas ou destinos (por exemplo, mudar para o Algarve), acede à aba "A Tua Viagem" para submeter uma readequação ou fala diretamente com a equipa de apoio técnico!';
      } else if (msgLower.includes('carta') || msgLower.includes('condução') || msgLower.includes('requisitos') || msgLower.includes('idade') || msgLower.includes('carta de conducao')) {
        botResponse = 'Requisitos de Condução: Para conduzires as nossas campervans compactas (Easy Drive) precisas de ter pelo menos 19 anos de idade e 1 ano completo de Carta de Condução Tipo B tradicional válida em Portugal.';
      } else if (msgLower.includes('seguro') || msgLower.includes('danos') || msgLower.includes('acidente')) {
        botResponse = 'Todas as reservas da YoungRoad incluem seguro básico contra terceiros e assistência em viagem 24/7 permanente. Podes fazer o upgrade para Cobertura Total sem qualquer franquia ao confirmar a reserva!';
      } else if (msgLower.includes('vaga') || msgLower.includes('portugal') || msgLower.includes('onde estacionar') || msgLower.includes('campismo')) {
        botResponse = 'Em Portugal, o pernoitar fora de parques autorizados é regulado. Recomendamos que uses as opções listadas de Campismo Oficial e Parques de Caravanismo na nossa aba de "Pontos de Interesse" para evitares coimas!';
      } else if (msgLower.includes('olá') || msgLower.includes('ola') || msgLower.includes('boas') || msgLower.includes('bom dia')) {
        botResponse = 'Olá de novo aventureiro! 🌍 Tudo bem? Diz-me que dúvidas tens sobre caução, datas de reservas, seguros ou locais para acampar na tua carrinha campervan!';
      }

      setMessages(prev => [...prev, {
        id: (Date.now() + 1).toString(),
        sender: 'assistant',
        text: botResponse,
        timestamp: `Hoje, ${timestamp}`,
      }]);
      setIsTyping(false);
    }, 1200);
  };

  const handleQuickQuestion = (question: string) => {
    handleSendMessage(question);
  };

  return (
    <div className="w-full bg-stone-50 min-h-screen py-8 text-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header (Image 7 Left Title) */}
        <div className="max-w-3xl mb-8 pl-1">
          <h1 className="text-3xl sm:text-4xl font-black text-stone-900 font-sans tracking-tight">
            Como podemos ajudar?
          </h1>
          <p className="text-stone-400 text-sm font-semibold mt-1">
            Encontra respostas rápidas para as dúvidas mais comuns ou fala diretamente com a nossa equipa através do assistente virtual.
          </p>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* ==================== LEFT FAQs (Image 7 Left Elements) ==================== */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* FAQ Category List Block */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {[
                { title: 'Reservas & Pagamentos', text: 'Opções de faturamento, prazos, faturas e métodos de reembolso.', icon: BookOpen },
                { title: 'Seguros & Danos', text: 'Franquias, seguros incluídos na reserva e termos em caso de acidentes.', icon: Shield },
                { title: 'Requisitos de Condução', text: 'Documentos do condutor, licença Tipo B, idades limites e termos vigentes.', icon: HelpCircle },
                { title: 'Política de Cancelamento', text: 'Políticas flexíveis de cancelamento com reembolso em até 48h antes.', icon: Calendar }
              ].map((faq, idx) => (
                <button
                  key={idx}
                  onClick={() => handleQuickQuestion(`Dúvida sobre ${faq.title}`)}
                  className="p-4 bg-white hover:bg-stone-50 rounded-2xl border border-stone-200/60 transition-all text-left shadow-xs flex items-center justify-between group cursor-pointer focus:outline-none"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-indigo-50 text-indigo-700 rounded-xl group-hover:bg-indigo-100 transition-colors">
                      <faq.icon className="w-4.5 h-4.5 stroke-[2.5]" />
                    </div>
                    <div>
                      <h4 className="text-xs font-black text-stone-900 font-sans uppercase tracking-wider">{faq.title}</h4>
                      <p className="text-[10px] text-stone-400 font-medium leading-none mt-1 line-clamp-1">{faq.text}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>

            {/* Emergency Hotline Button panel (Image 7 bottom left) */}
            <div className="bg-red-50 border border-red-100 rounded-3xl p-5 shadow-sm space-y-4 flex flex-col justify-between">
              <div className="space-y-1">
                <h4 className="text-xs font-black text-red-950 font-sans uppercase tracking-wider">Linha de Emergência 24/7</h4>
                <p className="text-red-800/80 text-[11px] font-medium leading-normal pl-0.5">
                  Apenas para incidentes graves ou acidentes mecânicos em viagem. Apoio local permanente.
                </p>
              </div>

              <button 
                onClick={() => setShowEmergencyModal(true)}
                className="w-full py-3 bg-primary hover:bg-primary-container text-white rounded-xl font-bold text-xs flex items-center justify-center gap-2 transition-all active:scale-97 cursor-pointer shadow-md"
              >
                <PhoneCall className="w-4 h-4 text-white" />
                <span>Ligar para Emergência</span>
              </button>
            </div>

          </div>

          {/* ==================== RIGHT CHATBOT widget (Image 7 Right) ==================== */}
          <div className="lg:col-span-8 bg-white rounded-3xl border border-stone-200 shadow-sm flex flex-col h-[520px] overflow-hidden">
            
            {/* Header info bar */}
            <div className="p-4.5 border-b border-stone-150 bg-stone-50 flex justify-between items-center shrink-0">
              <div className="flex items-center gap-2.5">
                {/* Chat profile icon */}
                <div className="w-10 h-10 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center relative">
                  <Headphones className="w-5 h-5 text-primary" />
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-500 rounded-full border-2 border-white" />
                </div>
                
                <div>
                  <h4 className="text-sm font-black text-stone-900 font-sans">YoungRoad Assistant</h4>
                  <span className="text-[10px] text-emerald-600 font-semibold flex items-center gap-1">
                    <span>●</span> Online agora
                  </span>
                </div>
              </div>

              {/* Chat action option dots */}
              <button 
                onClick={() => {
                  setMessages([messages[0]]);
                  setIsTyping(false);
                }} 
                className="text-stone-400 hover:text-stone-600 text-xs font-bold bg-white border border-stone-200 rounded-lg px-2.5 py-1"
              >
                Limpar Chat
              </button>
            </div>

            {/* Chat Messages Log view */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 bg-stone-50/40">
              
              {messages.map((msg) => {
                const isBot = msg.sender === 'assistant';
                return (
                  <div 
                    key={msg.id}
                    className={`flex gap-3 max-w-[85%] ${
                      isBot ? 'mr-auto items-start' : 'ml-auto flex-row-reverse items-start'
                    }`}
                  >
                    {/* Tiny avatar circle */}
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-xs shrink-0 ${
                      isBot ? 'bg-primary text-white' : 'bg-stone-350 text-stone-650 border border-stone-300'
                    }`}>
                      {isBot ? '🤖' : '👤'}
                    </div>

                    <div className="space-y-1">
                      {/* Msg bubble container */}
                      <div className={`rounded-2xl p-4.5 text-xs sm:text-sm font-medium leading-relaxed shadow-xs ${
                        isBot 
                          ? 'bg-stone-105 bg-stone-100 border border-stone-200/50 text-stone-800 rounded-tl-none' 
                          : 'bg-primary text-stone-50 rounded-tr-none'
                      }`}>
                        {msg.text}
                      </div>

                      {/* Time indicator */}
                      <span className="text-[9px] font-bold text-stone-400 block tracking-wide uppercase px-1">
                        {msg.timestamp}
                      </span>
                    </div>

                  </div>
                );
              })}

              {/* typing dots simulation bubble (Image 7 footer element) */}
              {isTyping && (
                <div className="flex gap-3 max-w-[85%] items-start animate-pulse">
                  <div className="w-8 h-8 rounded-full bg-primary text-white flex items-center justify-center text-xs text-center shrink-0">
                    🤖
                  </div>
                  <div className="p-3 bg-stone-100 border border-stone-200.5 rounded-2xl rounded-tl-none flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 rounded-full bg-stone-400 animate-bounce" />
                    <span className="w-1.5 h-1.5 rounded-full bg-stone-400 animate-bounce [animation-delay:0.2s]" />
                    <span className="w-1.5 h-1.5 rounded-full bg-stone-400 animate-bounce [animation-delay:0.4s]" />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Prompt options suggestions row (Image 7 suggestion button shortcuts) */}
            <div className="p-3.5 bg-stone-50/50 border-t border-stone-100 flex flex-wrap gap-2 shrink-0 overflow-x-auto select-none">
              <button 
                onClick={() => handleQuickQuestion('Ver as minhas reservas')}
                className="text-[10px] font-extrabold text-stone-600 bg-white border border-stone-250/70 rounded-full px-4 py-2 hover:bg-stone-100 hover:text-primary transition-colors cursor-pointer focus:outline-none shrink-0"
              >
                Ver as minhas reservas
              </button>
              <button 
                onClick={() => handleQuickQuestion('Como funciona a caução?')}
                className="text-[10px] font-extrabold text-stone-600 bg-white border border-stone-250/70 rounded-full px-4 py-2 hover:bg-stone-100 hover:text-primary transition-colors cursor-pointer focus:outline-none shrink-0"
              >
                Como funciona a caução?
              </button>
              <button 
                onClick={() => handleQuickQuestion('Quais as condições do seguro?')}
                className="text-[10px] font-extrabold text-stone-600 bg-white border border-stone-250/70 rounded-full px-4 py-2 hover:bg-stone-100 hover:text-primary transition-colors cursor-pointer focus:outline-none shrink-0"
              >
                Condições do Seguro?
              </button>
            </div>

            {/* Input send tray */}
            <div className="p-4 border-t border-stone-200 bg-white flex gap-2 items-center shrink-0">
              
              {/* Dummy attachments */}
              <button 
                onClick={() => alert('Sucesso: Anexar captura de documentos ou comprovativo de sinistro.')}
                className="p-3 bg-stone-100 text-stone-400 hover:text-stone-600 rounded-xl hover:bg-stone-200 transition-colors cursor-pointer focus:outline-none shrink-0"
              >
                <Paperclip className="w-4 h-4 stroke-[2.5]" />
              </button>

              <input
                type="text"
                placeholder="Escreve a tua mensagem..."
                className="flex-1 bg-stone-100 border border-stone-200 rounded-xl px-4 py-3 text-xs sm:text-sm font-semibold focus:outline-none focus:ring-1 focus:ring-primary/50"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSendMessage(inputText);
                }}
              />

              <button
                onClick={() => handleSendMessage(inputText)}
                className="p-3 bg-primary hover:bg-primary-container text-white rounded-xl transition-colors cursor-pointer focus:outline-none shrink-0"
              >
                <Send className="w-4 h-4 stroke-[2.5]" />
              </button>
            </div>

          </div>

        </div>
      </div>

      {/* EMERGENCY HOTLINE POPUP MODAL */}
      {showEmergencyModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-red-950/70 backdrop-blur-sm">
          <div className="bg-white rounded-3xl p-6 w-full max-w-sm shadow-2xl relative text-stone-800 border-t-8 border-red-650">
            <button 
              onClick={() => setShowEmergencyModal(false)}
              className="absolute right-4 top-4 text-stone-400 hover:text-stone-600 font-bold"
            >
              ✕
            </button>

            <div className="text-center space-y-4">
              <div className="w-14 h-14 bg-red-100 text-red-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                <ShieldAlert className="w-7 h-7 stroke-[2.5]" />
              </div>

              <div>
                <span className="text-[9px] font-black text-red-600 tracking-widest uppercase">Canal de Emergência Técnica</span>
                <h4 className="text-base font-black text-stone-900 font-sans mt-0.5">Ligar para Operador e Assistência Técnica?</h4>
              </div>

              <p className="text-xs text-stone-500 leading-normal pl-3 pr-3">
                Serás colocado em contacto de voz VoIP direto com o SOS YoungRoad para gerir problemas mecânicos urgentes ou assistência em viagens nas estradas.
              </p>

              <div className="grid grid-cols-2 gap-3 pt-2">
                <button
                  onClick={() => setShowEmergencyModal(false)}
                  className="py-2.5 bg-stone-100 text-stone-700 rounded-lg text-xs font-bold hover:bg-stone-200 transition-all cursor-pointer"
                >
                  Voltar
                </button>
                <button
                  onClick={() => {
                    setShowEmergencyModal(false);
                    alert('SOS: A ligar diretamente para o SOS YoungRoad pelo número internacional gratuito +351 800 247 247...');
                  }}
                  className="py-2.5 bg-red-650 hover:bg-red-700 text-white rounded-lg text-xs font-bold transition-all shadow-md shadow-red-200 cursor-pointer"
                >
                  Ligar SOS 📞
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
