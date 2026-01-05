
import React, { useState, useEffect } from 'react';
import { AppView, QuizAnswer } from './types.ts';
import IntroScreen from './components/IntroScreen.tsx';
import Quiz from './components/Quiz.tsx';
import ResultPage from './components/ResultPage.tsx';
import LandingPage from './components/LandingPage.tsx';
import { MAIN_HERO_IMAGE, EXPERT_NAME } from './constants.tsx';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>(AppView.INTRO);
  const [quizAnswers, setQuizAnswers] = useState<QuizAnswer[]>([]);
  const [loadingProgress, setLoadingProgress] = useState(0);

  // Smooth scroll to top when view changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [view]);

  // Loading animation logic
  useEffect(() => {
    if (view === AppView.LOADING) {
      const interval = setInterval(() => {
        setLoadingProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            setTimeout(() => setView(AppView.RESULT), 500);
            return 100;
          }
          return prev + 2;
        });
      }, 50);
      return () => clearInterval(interval);
    }
  }, [view]);

  const handleStartQuiz = () => setView(AppView.QUIZ);
  const handleGoToSite = () => setView(AppView.SITE);
  
  const handleQuizComplete = (answers: QuizAnswer[]) => {
    setQuizAnswers(answers);
    setLoadingProgress(0);
    setView(AppView.LOADING);
  };

  return (
    <div className="min-h-screen bg-[#FDFBF9] overflow-x-hidden">
      {view === AppView.INTRO && (
        <IntroScreen onStartQuiz={handleStartQuiz} onGoToSite={handleGoToSite} />
      )}
      
      {view === AppView.QUIZ && (
        <Quiz onComplete={handleQuizComplete} onGoToSite={handleGoToSite} />
      )}

      {view === AppView.LOADING && (
        <div className="fixed inset-0 z-[60] flex flex-col items-center justify-center bg-[#FDFBF9] p-8 text-center">
          <div className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-5" style={{ backgroundImage: `url(${MAIN_HERO_IMAGE})` }}></div>
          
          <div className="relative z-10 w-full max-w-xs space-y-8 animate-fadeIn">
            <div className="w-24 h-24 mx-auto rounded-full border-4 border-pink-200 overflow-hidden shadow-xl animate-float mb-4">
              <img src={MAIN_HERO_IMAGE} alt={EXPERT_NAME} className="w-full h-full object-cover" />
            </div>
            
            <div className="space-y-4">
              <h2 className="text-2xl font-serif text-rose-950">Analisando...</h2>
              <p className="text-gray-500 text-sm font-light italic">Processando suas respostas para criar sua avaliação personalizada.</p>
            </div>

            <div className="w-full space-y-2">
              <div className="h-2 w-full bg-pink-100 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-pink-500 transition-all duration-300 ease-out"
                  style={{ width: `${loadingProgress}%` }}
                ></div>
              </div>
              <div className="flex justify-between text-[10px] uppercase tracking-widest text-pink-800/60 font-bold">
                <span>Inteligência Facial</span>
                <span>{loadingProgress}%</span>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {view === AppView.RESULT && (
        <ResultPage answers={quizAnswers} onGoToSite={handleGoToSite} />
      )}
      
      {view === AppView.SITE && (
        <LandingPage />
      )}
    </div>
  );
};

export default App;
