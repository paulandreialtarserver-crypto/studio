export interface GradingScaleEntry {
  grade: string;
  minPercentage: number;
}

export interface Assignment {
  id: string;
  name: string;
  weight: number;
  score?: number; // Optional until completed
  maxScore: number;
}

export interface Student {
  id: string;
  name: string;
  assignments: Assignment[];
}

export const DEFAULT_GRADING_SCALE: GradingScaleEntry[] = [
  { grade: 'A', minPercentage: 90 },
  { grade: 'B', minPercentage: 80 },
  { grade: 'C', minPercentage: 70 },
  { grade: 'D', minPercentage: 60 },
  { grade: 'F', minPercentage: 0 },
];
