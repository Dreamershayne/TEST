export enum MBTIDimension {
  EI = 'EI', // Extraversion vs Introversion
  SN = 'SN', // Sensing vs Intuition
  TF = 'TF', // Thinking vs Feeling
  JP = 'JP'  // Judging vs Perceiving
}

export interface AnswerOption {
  text: string;
  value: string; // e.g., 'E', 'I', 'S', 'N'...
}

export interface Question {
  id: number;
  dimension: MBTIDimension;
  question: string;
  options: [AnswerOption, AnswerOption];
}

export interface AIResult {
  nickname: string;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  bestMatch: string; // Just a string like "ENTP" or "Warm Robot"
  advice: string;
}

export interface UserAnswers {
  [key: number]: string; // questionId: value ('E', 'I', etc.)
}