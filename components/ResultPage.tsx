
import React from 'react';
import { MAIN_HERO_IMAGE, EXPERT_NAME, WHATSAPP_LINK } from '../constants.tsx';
import { QuizAnswer } from '../types.ts';

interface ResultPageProps {
  answers: QuizAnswer[];
  onGoToSite: () => void;
}

const ResultPage: React.FC<ResultPageProps> = ({ answers, onGoToSite }) => {
  const getWhatsAppMsg = () => {
    let msg = `Olá ${EXPERT_NAME}, acabei de fazer minha avaliação personalizada:\n\n`;
    answers.forEach(a => {
      msg += `*${a.question}*\n- ${a.answer}\n\n`;
    });
    msg += `Meu perfil foi aprovado como compatível! Gostaria de agendar minha consulta.`;
    return encodeURIComponent(msg);
  };

  const finalWhatsAppLink = `${WHATSAPP_LINK}&text=${getWhatsAppMsg()}`;

  return (
    <div className="min-h-screen flex flex-col bg-rose-50 text-rose-950 overflow-hidden p-4 animate-fadeIn">
      {/* Header Section - Compact */}
      <div className="text-center pt-4 mb-4">
        <span className="bg-pink-500 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-2 inline-block shadow-sm">
          Perfil Compatível. Você é a Paciente ideal.
        </span>
      </div>

      {/* Main Content Group - Visual focus on Expert and Text */}
      <div className="flex-1 flex flex-col items-center justify-center max-w-sm mx-auto w-full">
        {/* Profile Frame - Chest Up focus */}
        <div className="relative w-40 h-40 md:w-48 md:h-48 rounded-full overflow-hidden shadow-2xl border-4 border-white mb-6 animate-float">
          <img 
            src={MAIN_HERO_IMAGE} 
            alt={EXPERT_NAME} 
            className="w-full h-full object-cover object-[center_20%]"
          />
        </div>

        {/* Persuasive Text Block */}
        <div className="text-center mb-8 px-2">
          <p className="text-lg md:text-xl font-serif leading-tight text-rose-900">
            "Com base nas suas respostas, o Método da <span className="text-pink-600 font-bold">{EXPERT_NAME}</span> consegue entregar exatamente a naturalidade e segurança que você procura."
          </p>
        </div>

        {/* Compact Button Stack */}
        <div className="w-full flex flex-col gap-3">
          <a 
            href={finalWhatsAppLink}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-pink-500 text-white py-4 px-6 rounded-2xl text-center font-bold text-base shadow-lg transition-all transform active:scale-95 hover:bg-pink-600 animate-pulse"
          >
            1- Enviar minha avaliação a DRA
          </a>
          
          <a 
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full bg-rose-950 text-white py-4 px-6 rounded-2xl text-center font-bold text-base shadow-lg transition-all transform active:scale-95 hover:bg-rose-900"
          >
            2- CHAMAR NO WHATSAPP SEM COMPROMISSO
          </a>

          <button 
            onClick={onGoToSite}
            className="w-full bg-white border border-rose-100 text-rose-900/60 py-4 px-6 rounded-2xl text-center font-semibold text-sm transition-all hover:text-rose-950"
          >
            3- NÃO ENVIAR E CONTINUAR NO SITE
          </button>
        </div>
      </div>

      {/* Footer Branding */}
      <div className="pb-4 pt-4 text-center">
        <span className="signature text-xl text-rose-300 opacity-50">{EXPERT_NAME}</span>
      </div>
    </div>
  );
};

export default ResultPage;
