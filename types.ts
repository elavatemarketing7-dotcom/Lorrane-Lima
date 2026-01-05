
export enum AppView {
  INTRO = 'INTRO',
  QUIZ = 'QUIZ',
  LOADING = 'LOADING',
  RESULT = 'RESULT',
  SITE = 'SITE'
}

export interface QuizAnswer {
  question: string;
  answer: string;
}

export interface ImageItem {
  url: string;
  alt: string;
}
