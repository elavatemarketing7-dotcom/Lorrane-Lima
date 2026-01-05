
import React from 'react';
import { MAIN_HERO_IMAGE, EXPERT_NAME } from '../constants';

interface IntroScreenProps {
  onStartQuiz: () => void;
  onGoToSite: () => void;
}

const IntroScreen: React.FC<IntroScreenProps> = ({ onStartQuiz, onGoToSite }) => {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center p-6 text-center">
      {/* Background Image Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat opacity-20 grayscale"
        style={{ backgroundImage: `url(${MAIN_HERO_IMAGE})` }}
      ></div>
      
      <div className="relative z-10 max-w-md w-full space-y-8 animate-fadeIn">
        <div className="space-y-2">
          <h2 className="text-pink-800 font-medium tracking-widest uppercase text-sm">Bem-vinda ao universo</h2>
          <h1 className="text-5xl font-serif text-rose-950">{EXPERT_NAME}</h1>
          <p className="text-gray-600 italic">Beleza com propósito e naturalidade</p>
        </div>

        <div className="flex flex-col gap-4">
          <button 
            onClick={onStartQuiz}
            className="bg-rose-950 text-white py-5 px-8 rounded-full text-lg font-semibold shadow-xl hover:bg-rose-900 transition-all transform active:scale-95"
          >
            Fazer Avaliação Personalizada
            <span className="block text-xs font-light opacity-80">Leva menos de 1 minuto</span>
          </button>
          
          <button 
            onClick={onGoToSite}
            className="bg-white border-2 border-rose-950/10 text-rose-950 py-4 px-8 rounded-full text-md font-medium hover:bg-pink-50 transition-all"
          >
            Ir Direto para o Site
          </button>
        </div>
      </div>
    </div>
  );
};

export default IntroScreen;
