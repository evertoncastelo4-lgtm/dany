/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  Image as ImageIcon, 
  Video, 
  Heart, 
  MessageSquare, 
  Instagram, 
  Lock,
  ArrowRight,
  MoreVertical,
  MoreHorizontal,
  Bell,
  Sparkles,
  AlertTriangle,
  ChevronDown,
  LayoutGrid,
  Search,
  Flame,
  Bookmark,
  X,
  Video as VideoIcon,
  Zap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface MediaItem {
  id: number;
  type: 'image' | 'video';
  url: string;
  thumbnail: string;
  isPaid?: boolean;
}

const MOCK_MEDIA: MediaItem[] = [
  { id: 1, type: 'image', url: 'https://i.imgur.com/IEJdJYU.jpeg', thumbnail: 'https://i.imgur.com/IEJdJYU.jpeg', isPaid: false },
  { id: 2, type: 'video', url: 'https://i.imgur.com/IEJdJYU.jpeg', thumbnail: 'https://i.imgur.com/IEJdJYU.jpeg', isPaid: true },
  { id: 3, type: 'image', url: 'https://i.imgur.com/IEJdJYU.jpeg', thumbnail: 'https://i.imgur.com/IEJdJYU.jpeg', isPaid: false },
  { id: 4, type: 'image', url: 'https://i.imgur.com/IEJdJYU.jpeg', thumbnail: 'https://i.imgur.com/IEJdJYU.jpeg', isPaid: true },
  { id: 5, type: 'video', url: 'https://i.imgur.com/IEJdJYU.jpeg', thumbnail: 'https://i.imgur.com/IEJdJYU.jpeg', isPaid: false },
  { id: 6, type: 'image', url: 'https://i.imgur.com/IEJdJYU.jpeg', thumbnail: 'https://i.imgur.com/IEJdJYU.jpeg', isPaid: false },
  { id: 7, type: 'image', url: 'https://i.imgur.com/IEJdJYU.jpeg', thumbnail: 'https://i.imgur.com/IEJdJYU.jpeg', isPaid: true },
  { id: 8, type: 'video', url: 'https://i.imgur.com/IEJdJYU.jpeg', thumbnail: 'https://i.imgur.com/IEJdJYU.jpeg', isPaid: false },
  { id: 9, type: 'image', url: 'https://i.imgur.com/IEJdJYU.jpeg', thumbnail: 'https://i.imgur.com/IEJdJYU.jpeg', isPaid: true },
];

export default function App() {
  const [activeTab, setActiveTab] = useState('postagens');
  const [activeMediaTab, setActiveMediaTab] = useState('todos');
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null);
  const [showOrderBump, setShowOrderBump] = useState(false);
  const [showFullBio, setShowFullBio] = useState(false);
  const [showSubscriptions, setShowSubscriptions] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowOrderBump(true);
    }, 2000); // Aparece após 2 segundos

    // Proteção contra cópia
    const preventCopy = (e: KeyboardEvent) => {
      // Bloqueia Ctrl+C, Ctrl+U, Ctrl+S, Ctrl+P, F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+Shift+C
      if (
        (e.ctrlKey && (e.key === 'c' || e.key === 'u' || e.key === 's' || e.key === 'p' || e.key === 'i' || e.key === 'j')) ||
        (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) ||
        e.key === 'F12'
      ) {
        e.preventDefault();
        return false;
      }
    };

    const preventContextMenu = (e: MouseEvent) => {
      e.preventDefault();
    };

    const preventDrag = (e: DragEvent) => {
      e.preventDefault();
    };

    window.addEventListener('keydown', preventCopy);
    window.addEventListener('contextmenu', preventContextMenu);
    window.addEventListener('dragstart', preventDrag);

    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', preventCopy);
      window.removeEventListener('contextmenu', preventContextMenu);
      window.removeEventListener('dragstart', preventDrag);
    };
  }, []);

  const handleSubscribe = (url: string = 'https://paylume.fans/c/privacy-9f84') => {
    window.open(url, '_blank');
  };

  return (
    <div className="min-h-screen bg-white pb-8 font-sans">
      {/* Navbar */}
      <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 px-4 h-[64px] flex items-center justify-between">
        <div className="flex items-center" translate="no">
          <span className="font-sans font-black text-[24px] tracking-tighter text-[#1a1a1a] leading-none">privacy</span>
          <span className="w-[5px] h-[5px] rounded-full bg-[#ff8a00] ml-[1px] mt-[14px]"></span>
        </div>

        <div className="w-10" /> {/* Spacer to keep logo centered if needed, or just empty */}
      </nav>

      <main className="max-w-[700px] mx-auto mt-4 px-4 sm:px-0 pb-24">
        <div className="bg-white rounded-[32px] overflow-hidden shadow-sm border border-gray-100">
          {/* Top Profile Header (Name & More) */}
          <div className="flex items-center justify-center relative py-4 px-4 bg-white">
            <h2 className="font-bold text-gray-800 text-base">Dany</h2>
            <button className="absolute right-4 p-1 text-gray-600 hover:bg-gray-50 rounded-full transition-colors">
              <MoreVertical className="w-5 h-5" />
            </button>
          </div>

          {/* Profile Header Area */}
          <div className="relative px-4 pt-2">
            {/* Cover */}
            <div className="h-48 sm:h-64 w-full overflow-hidden rounded-t-[32px] relative">
              <img 
                src="https://i.ibb.co/35Gfr8y8/ace67dc10bc70f588846539944bef048.webp" 
                alt="Cover" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            {/* Avatar & Stats Row */}
            <div className="relative flex items-end justify-between px-6 -mt-12">
              <div className="relative">
                <div className="w-28 h-28 rounded-full border-[4px] border-white overflow-hidden bg-white shadow-md">
                  <img 
                    src="https://i.imgur.com/IEJdJYU.jpeg" 
                    alt="Avatar" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </div>

              {/* Stats Overlay - Below cover, next to avatar */}
              <div className="flex gap-4 text-gray-400 pb-8">
                <div className="flex items-center gap-1">
                  <ImageIcon className="w-4 h-4" />
                  <span className="text-[13px] font-bold">114</span>
                </div>
                <div className="flex items-center gap-1">
                  <Video className="w-4 h-4" />
                  <span className="text-[13px] font-bold">75</span>
                </div>
                <div className="flex items-center gap-1">
                  <Lock className="w-4 h-4" />
                  <span className="text-[13px] font-bold">6</span>
                </div>
                <div className="flex items-center gap-1">
                  <Heart className="w-4 h-4" />
                  <span className="text-[13px] font-bold">21.8K</span>
                </div>
              </div>
            </div>
          </div>

          {/* Profile Info */}
          <div className="px-6 pt-4 pb-6">
            <div className="flex items-center gap-1.5">
              <h1 className="text-2xl font-black text-gray-900 tracking-tight">Dany</h1>
              <div className="w-5 h-5 rounded-full bg-[#fff0e6] flex items-center justify-center">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#ff8a00] fill-none" />
              </div>
            </div>
            <p className="text-gray-500 text-[15px] font-medium">@dany_leydi1</p>

            <div className="mt-3 text-[15px] text-gray-700 leading-relaxed font-medium">
              {showFullBio ? (
                <div className="whitespace-pre-line">
                  Insta: @dany_leydi1 🔥{"\n"}
                  Conteúdo explícito solo e com mulheres, cheio de intensidade, prazer e narração envolvente 😈{"\n\n"}
                  Sempre com interação no chat… assina e vem viver isso comigo 💋
                </div>
              ) : (
                "Insta: @dany_leydi1 🔥 Conteúdo explícito solo e com mulheres, cheio de intensidade..."
              )}
              <div className="mt-1">
                <button 
                  onClick={() => setShowFullBio(!showFullBio)}
                  className="text-[#ff8a00] font-bold text-[14px] hover:underline"
                >
                  {showFullBio ? "Ler menos" : "Ler mais"}
                </button>
              </div>
            </div>

            <div className="mt-4">
              <a 
                href="https://www.instagram.com/dany_leydi1/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white rounded-xl flex items-center justify-center border border-gray-100 shadow-sm hover:bg-gray-50 transition-colors"
              >
                <Instagram className="w-5 h-5 text-gray-600" />
              </a>
            </div>

            {/* Subscription Offer Card */}
            <div className="mt-8 bg-[#fdfaf7] rounded-[32px] p-6 border border-gray-200/30">
              <div className="flex items-center gap-2 mb-5">
                <Sparkles className="w-5 h-5 text-[#ff8a00]" />
                <h2 className="font-bold text-gray-900 text-lg">Oferta de assinatura</h2>
              </div>

              <div className="flex items-center gap-3 mb-8">
                <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0 border-2 border-white shadow-sm">
                  <img src="https://i.imgur.com/IEJdJYU.jpeg" alt="Mini Avatar" referrerPolicy="no-referrer" />
                </div>
                <div className="bg-white rounded-full px-4 py-2 flex items-center gap-2 border border-gray-100 shadow-sm">
                  <p className="text-[13px] font-bold text-gray-700">
                    Oferta especial 80% DE DESCONTO
                  </p>
                  <AlertTriangle className="w-4 h-4 text-yellow-500 fill-yellow-500 text-white" />
                </div>
              </div>

              <div className="relative pt-4">
                <div className="absolute top-0 left-6 px-3 py-1 bg-[#e6fcf5] text-[#0ca678] text-[11px] font-black rounded-full uppercase z-10 border border-white shadow-sm">
                  Economize 80%
                </div>
                <button 
                  onClick={() => handleSubscribe('https://paylume.fans/c/privacy-9f84')}
                  className="w-full btn-animated-custom btn-brand-custom py-5 text-lg"
                >
                  Assinar agora R$ 17,99
                </button>
              </div>
              <p className="text-right text-[11px] text-gray-400 font-bold mt-3 pr-2">
                Preço original <span className="line-through">R$ 89,95</span>
              </p>

              {/* Other Subscriptions */}
              <div className="mt-8">
                <button 
                  onClick={() => setShowSubscriptions(!showSubscriptions)}
                  className="w-full flex items-center justify-between py-2 mb-4 hover:opacity-70 transition-opacity"
                >
                  <span className="font-bold text-gray-900 text-lg">Assinaturas</span>
                  <motion.div
                    animate={{ rotate: showSubscriptions ? 0 : -90 }}
                    transition={{ duration: 0.2 }}
                  >
                    <ChevronDown className="w-6 h-6 text-gray-400" />
                  </motion.div>
                </button>
                
                <AnimatePresence>
                  {showSubscriptions && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="space-y-4 pb-2">
                        <button 
                          onClick={() => handleSubscribe('https://paylume.fans/c/privacy-6b4e')}
                          className="w-full flex items-center justify-between px-6 py-5 bg-gradient-to-r from-[#f9af77]/60 to-[#f58170]/60 text-gray-900 font-black rounded-[24px] hover:from-[#f9af77]/70 hover:to-[#f58170]/70 transition-all text-base"
                        >
                          <span>3 meses (50% off)</span>
                          <span className="whitespace-nowrap ml-2">R$ 24,99</span>
                        </button>
                        <button 
                          onClick={() => handleSubscribe('https://paylume.fans/c/privacy-f45b')}
                          className="w-full flex items-center justify-between px-6 py-5 bg-gradient-to-r from-[#f9af77]/60 to-[#f58170]/60 text-gray-900 font-black rounded-[24px] hover:from-[#f9af77]/70 hover:to-[#f58170]/70 transition-all text-base"
                        >
                          <span>6 meses (60% off)</span>
                          <span className="whitespace-nowrap ml-2">R$ 39,99</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-6 bg-white rounded-[24px] border border-gray-100 overflow-hidden flex shadow-sm p-1">
          <button 
            onClick={() => setActiveTab('postagens')}
            className={`flex-1 py-4 flex items-center justify-center gap-3 text-[15px] font-bold transition-all rounded-[20px] ${activeTab === 'postagens' ? 'text-[#ff8a00] bg-[#fff0e6]/30 border-b-2 border-[#ff8a00]' : 'text-gray-400'}`}
          >
            <LayoutGrid className="w-5 h-5" />
            127 Postagens
          </button>
          <button 
            onClick={() => setActiveTab('midias')}
            className={`flex-1 py-4 flex items-center justify-center gap-3 text-[15px] font-bold transition-all rounded-[20px] ${activeTab === 'midias' ? 'text-[#ff8a00] bg-[#fff0e6]/30 border-b-2 border-[#ff8a00]' : 'text-gray-400'}`}
          >
            <ImageIcon className="w-5 h-5" />
            189 Mídias
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'postagens' ? (
          <div className="mt-6 bg-white rounded-[32px] overflow-hidden shadow-sm border border-gray-100">
            <div className="p-4 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full overflow-hidden border border-gray-100">
                  <img src="https://i.imgur.com/IEJdJYU.jpeg" alt="Avatar" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    <span className="font-bold text-sm text-gray-900">Dany</span>
                    <div className="w-3.5 h-3.5 rounded-full bg-[#fff0e6] flex items-center justify-center">
                      <CheckCircle2 className="w-2.5 h-2.5 text-[#ff8a00] fill-none" />
                    </div>
                  </div>
                  <p className="text-[11px] text-gray-400 font-medium">@dany_leydi1</p>
                </div>
              </div>
              <button className="p-2 text-gray-400">
                <MoreVertical className="w-5 h-5" />
              </button>
            </div>

            <div className="aspect-[4/3] bg-[#fdfaf7] flex flex-col items-center justify-center relative">
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black/5" />
              <div className="w-20 h-20 rounded-3xl bg-white/90 backdrop-blur-sm flex items-center justify-center shadow-sm border border-white/50 z-10">
                <Lock className="w-10 h-10 text-gray-300" />
              </div>
              
              <div className="absolute bottom-6 flex gap-6 text-gray-400 font-bold text-[12px] z-10">
                <div className="flex items-center gap-1.5">
                  <ImageIcon className="w-4 h-4" />
                  114
                </div>
                <div className="flex items-center gap-1.5">
                  <Video className="w-4 h-4" />
                  75
                </div>
                <div className="flex items-center gap-1.5">
                  <Heart className="w-4 h-4" />
                  21.8K
                </div>
              </div>
            </div>

            <div className="p-5 flex items-center justify-between border-t border-gray-50">
              <div className="flex items-center gap-5">
                <button className="text-gray-400 hover:text-brand-primary transition-colors">
                  <Heart className="w-7 h-7" />
                </button>
                <button className="text-gray-400 hover:text-brand-primary transition-colors">
                  <MessageSquare className="w-7 h-7" />
                </button>
                <button className="text-gray-400 hover:text-brand-primary transition-colors">
                  <div className="w-7 h-7 rounded-full border-2 border-current flex items-center justify-center text-[12px] font-black">
                    $
                  </div>
                </button>
              </div>
              <button className="text-gray-400 hover:text-brand-primary transition-colors">
                <Bookmark className="w-7 h-7" />
              </button>
            </div>
          </div>
        ) : (
          <div className="mt-6 bg-white rounded-[32px] p-6 shadow-sm border border-gray-100">
            {/* Media Sub-tabs */}
            <div className="flex items-center justify-center gap-2 mb-6">
              {['todos', 'fotos', 'vídeos', 'pagos'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveMediaTab(tab)}
                  className={`px-3 py-1.5 rounded-full text-[13px] font-bold capitalize transition-all ${
                    activeMediaTab === tab 
                      ? 'bg-[#fff0e6] text-[#ff8a00]' 
                      : 'text-gray-500 hover:bg-gray-50'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>

            {/* Media Grid */}
            <div className="grid grid-cols-3 gap-1 sm:gap-2">
              {MOCK_MEDIA.filter(item => {
                if (activeMediaTab === 'todos') return true;
                if (activeMediaTab === 'fotos') return item.type === 'image';
                if (activeMediaTab === 'vídeos') return item.type === 'video';
                if (activeMediaTab === 'pagos') return item.isPaid;
                return true;
              }).map((item) => (
                <button 
                  key={item.id} 
                  onClick={() => setSelectedMedia(item)}
                  className="aspect-square bg-[#fdfaf7] rounded-xl flex items-center justify-center relative overflow-hidden group"
                >
                  <div className="absolute inset-0 flex items-center justify-center z-10">
                    <div className="w-10 h-10 rounded-full bg-white/80 backdrop-blur-sm flex items-center justify-center shadow-sm">
                      <Lock className="w-5 h-5 text-gray-400" />
                    </div>
                  </div>
                  {item.type === 'video' && (
                    <div className="absolute top-2 right-2 z-10">
                      <Video className="w-4 h-4 text-gray-300" />
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Order Bump Modal */}
      <AnimatePresence>
        {showOrderBump && (
          <div className="fixed inset-0 z-[110] flex items-center justify-center px-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowOrderBump(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-[400px] bg-white rounded-[32px] overflow-hidden shadow-2xl"
            >
              {/* Header Image/Gradient */}
              <div className="h-32 bg-gradient-to-br from-[#ff8a00] to-[#f58170] flex items-center justify-center relative">
                <button 
                  onClick={() => setShowOrderBump(false)}
                  className="absolute top-4 right-4 w-8 h-8 bg-black/10 hover:bg-black/20 rounded-full flex items-center justify-center text-white transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-8 text-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 bg-[#fff0e6] text-[#ff8a00] rounded-full text-[12px] font-black uppercase mb-4">
                  <Sparkles className="w-3 h-3" />
                  Oferta Relâmpago
                </div>
                
                <h3 className="text-2xl font-black text-gray-900 leading-tight mb-2">
                  Acesso Total + Chamada de Vídeo por R$ 19,99! 🔞
                </h3>
                
                <p className="text-gray-500 text-[15px] font-medium mb-8">
                  Garanta agora todos os meus conteúdos exclusivos e uma chamada de vídeo privada comigo.
                </p>

                <button 
                  onClick={() => {
                    handleSubscribe('https://paylume.fans/c/privacy-9f84');
                    setShowOrderBump(false);
                  }}
                  className="w-full btn-animated-custom btn-brand-custom py-5 text-lg"
                >
                  Quero aproveitar agora!
                </button>
                
                <button 
                  onClick={() => setShowOrderBump(false)}
                  className="mt-4 text-gray-400 text-sm font-bold hover:text-gray-600 transition-colors"
                >
                  Não, obrigado. Quero continuar.
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Media Preview Modal */}
      <AnimatePresence>
        {selectedMedia && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedMedia(null)}
              className="absolute inset-0 bg-black/90 backdrop-blur-sm"
            />
            
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-lg bg-white rounded-[32px] overflow-hidden shadow-2xl z-10"
            >
              <button 
                onClick={() => setSelectedMedia(null)}
                className="absolute top-4 right-4 p-2 bg-black/20 hover:bg-black/40 text-white rounded-full transition-colors z-20"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="relative aspect-[3/4] bg-[#fdfaf7]">
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                  <div className="w-20 h-20 rounded-3xl bg-white/80 backdrop-blur-md border border-gray-100 flex items-center justify-center mb-6 shadow-sm">
                    <Lock className="w-10 h-10 text-gray-400" />
                  </div>
                  <h3 className="text-gray-900 text-2xl font-black mb-2 tracking-tight">Conteúdo Exclusivo</h3>
                  <p className="text-gray-500 text-base font-medium mb-8">
                    Assine agora para desbloquear este {selectedMedia.type === 'video' ? 'vídeo' : 'post'} e todo o conteúdo de Dany.
                  </p>
                  
                  <button 
                    onClick={() => {
                      setSelectedMedia(null);
                      handleSubscribe();
                    }}
                    className="w-full btn-animated-custom btn-brand-custom py-5 text-lg"
                  >
                    Desbloquear agora
                  </button>
                  
                  <button 
                    onClick={() => setSelectedMedia(null)}
                    className="mt-4 text-gray-400 font-bold hover:text-gray-600 transition-colors"
                  >
                    Voltar
                  </button>
                </div>

                {selectedMedia.type === 'video' && (
                  <div className="absolute top-4 left-4 px-3 py-1 bg-gray-100 rounded-full flex items-center gap-2">
                    <Video className="w-4 h-4 text-gray-500" />
                    <span className="text-gray-500 text-xs font-bold">VÍDEO</span>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
