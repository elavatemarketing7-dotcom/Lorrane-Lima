
import React, { useState } from 'react';
import { QUIZ_QUESTIONS, MAIN_HERO_IMAGE, EXPERT_NAME } from '../constants.tsx';
import { QuizAnswer } from '../types.ts';

interface QuizProps {
  onComplete: (answers: QuizAnswer[]) => void;
  onGoToSite: () => void;
}

const Quiz: React.FC<QuizProps> = ({ onComplete, onGoToSite }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<QuizAnswer[]>([]);

  const handleAnswer = (answer: string) => {
    const newAnswers = [...answers, { question: QUIZ_QUESTIONS[currentStep].question, answer }];
    setAnswers(newAnswers);

    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete(newAnswers);
    }
  };

  const progress = ((currentStep + 1) / QUIZ_QUESTIONS.length) * 100;

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#FDFBF9] overflow-hidden">
      {/* Quiz Background Overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-5 pointer-events-none"
        style={{ backgroundImage: `url(${MAIN_HERO_IMAGE})` }}
      ></div>

      {/* Header */}
      <div className="relative z-10 px-6 pt-8 pb-4 flex items-center justify-between">
        <span className="font-serif text-xl text-rose-950 opacity-70">{EXPERT_NAME}</span>
        <button onClick={onGoToSite} className="text-gray-400 text-sm underline">Pular para o site</button>
      </div>

      {/* Hero Floating Frame */}
      <div className="relative z-10 flex justify-center mt-2 mb-6">
        <div className="w-24 h-24 rounded-full border-4 border-pink-200 overflow-hidden shadow-2xl animate-float">
          <img src={MAIN_HERO_IMAGE} alt={EXPERT_NAME} className="w-full h-full object-cover" />
        </div>
      </div>

      {/* Progress Bar */}
      <div className="relative z-10 w-full px-8 mb-8">
        <div className="h-1.5 w-full bg-pink-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-rose-500 transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          ></div>
        </div>
        <p className="text-center text-[10px] uppercase tracking-widest text-pink-800/60 mt-2 font-semibold">
          Pergunta {currentStep + 1} de {QUIZ_QUESTIONS.length}
        </p>
      </div>

      {/* Question Content */}
      <div className="relative z-10 flex-1 px-6 flex flex-col">
        <h3 className="text-2xl font-serif text-rose-950 text-center mb-8 px-2 leading-tight">
          {QUIZ_QUESTIONS[currentStep].question}
        </h3>

        <div className="flex flex-col gap-3 w-full max-w-sm mx-auto">
          {QUIZ_QUESTIONS[currentStep].options.map((option, idx) => (
            <button
              key={idx}
              onClick={() => handleAnswer(option)}
              className="w-full bg-white border border-pink-100 py-5 px-6 rounded-2xl text-rose-950 font-medium text-left shadow-sm active:bg-rose-500 active:text-white transition-all transform hover:translate-y-[-2px] hover:shadow-md"
            >
              {option}
            </button>
          ))}
        </div>
      </div>

      <div className="p-8 text-center text-gray-400 text-xs italic">
        Sua avaliação é 100% segura e personalizada.
      </div>
    </div>
  );
};

export default Quiz;
