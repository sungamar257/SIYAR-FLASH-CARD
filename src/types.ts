export interface Flashcard {
  id: number;
  question: string;
  answer: string;
  category: string;
  difficulty?: 'Concept' | 'History' | 'Legal Rule' | 'Case Study';
  source?: string;
}
