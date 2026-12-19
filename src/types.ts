export interface Chapter {
  id: number;
  title: string;
}

export interface TableData {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface ThinkingPrompt {
  question: string;
  hints: [string, string] | string[];
  answer: string;
}

export interface MiniCheckQuestion {
  q: string;
  options: string[];
  answer: number;
  explain: string;
}

export interface StepItem {
  id: string;
  chapter: number;
  level: 'Cơ bản' | 'Trung cấp' | 'Vận dụng cao' | string;
  title: string;
  summary: string[];
  table?: TableData;
  practice: string;
  thinking: ThinkingPrompt;
  miniCheck: MiniCheckQuestion[];
}

export interface QuizQuestion {
  id: number;
  chapter: number;
  stepId: string;
  q: string;
  options: string[];
  answer: number;
  hint: string;
  explain: string;
}

export type AppMode = 'study' | 'quiz';
export type StepRating = 'mastered' | 'partial' | 'unclear';
export type ExamGenMode = 'smart' | 'fresh' | 'chapter1' | 'chapter2' | 'chapter3' | 'wrong';
export type GradingMode = 'instant' | 'exam';
export type QuestionTag = 'new' | 'review' | 'wrong';

export interface FreeNote {
  id: number;
  text: string;
}

export interface ExamItem {
  qId: number;
  shuffledOpts: string[];
  shuffledAns: number;
  tag: QuestionTag;
}

export interface CurrentExam {
  id: number;
  mode: ExamGenMode;
  label: string;
  items: ExamItem[];
  answers: Record<number, number>;
  submitted: boolean;
  currentIndex: number;
}

export interface StudyState {
  mode: AppMode;
  currentStepId: string;
  stepRatings: Record<string, StepRating>;
  miniCheckAnswers: Record<string, number>;
  stepNotes: Record<string, string>;
  freeNotes: FreeNote[];
  seenIds: number[];
  masteredIds: number[];
  wrongIds: number[];
  attemptCount: number;
  examGenMode: ExamGenMode;
  gradingMode: GradingMode;
  currentExam: CurrentExam | null;
}

export interface ToastMessage {
  id: number;
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
}
