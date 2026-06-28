export type Difficulty = 'Oson' | 'Oʻrtacha' | 'Qiyin';

export type Category = 'Mantiq' | 'Riyoziyot' | 'Detektiv' | 'Topishmoq' | 'Kriptogramma';

export interface Puzzle {
  id: string;
  title: string;
  description: string;
  category: Category;
  difficulty: Difficulty;
  hint: string;
  answer: string; // Correct baseline answer
  acceptedAnswers: string[]; // Variations (trimmed, lowercased, etc.)
  explanation: string; // The "Aha!" explanation
  points: number;
  interactiveType?: 'text' | 'grid' | 'choice';
  choices?: string[]; // If interactiveType is 'choice'
  gridOptions?: {
    rows: string[];
    cols: string[];
  }; // If interactiveType is 'grid' (custom matrix helper)
}

export interface UserProgress {
  score: number;
  completedIds: string[];
  hintsUsedIds: string[];
  streak: number;
  lastActiveDate: string | null;
  categoryStats: Record<Category, number>;
}

export interface CustomPuzzle {
  id: string;
  title: string;
  description: string;
  category: Category;
  difficulty: Difficulty;
  hint: string;
  answer: string;
  acceptedAnswers: string[];
  explanation: string;
  points: number;
}
