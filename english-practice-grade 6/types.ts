
export enum QuestionType {
  MULTIPLE_CHOICE = 'MULTIPLE_CHOICE',
  TRUE_FALSE = 'TRUE_FALSE',
  FILL_IN_THE_BLANK = 'FILL_IN_THE_BLANK'
}

export interface Question {
  id: number;
  type: QuestionType;
  questionText: string;
  options?: string[];
  correctAnswer: string; // Internal for scoring
}

export interface Section {
  title: string;
  description?: string;
  questions: Question[];
}

export interface TestData {
  id: number;
  title: string;
  sections: Section[];
}
