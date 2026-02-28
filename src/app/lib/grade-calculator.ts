import type { Assignment, GradingScaleEntry } from './grade-types';

export class GradeCalculator {
  static getLetterGrade(percentage: number, scale: GradingScaleEntry[]): string {
    const sorted = [...scale].sort((a, b) => b.minPercentage - a.minPercentage);
    for (const entry of sorted) {
      if (percentage >= entry.minPercentage) return entry.grade;
    }
    return 'F';
  }

  static calculateCurrentGrade(assignments: Assignment[]): { 
    percentage: number; 
    totalWeightProcessed: number; 
  } {
    const scoredAssignments = assignments.filter(a => a.score !== undefined);
    if (scoredAssignments.length === 0) return { percentage: 0, totalWeightProcessed: 0 };

    let weightedSum = 0;
    let totalWeight = 0;

    scoredAssignments.forEach(a => {
      const scorePercentage = (a.score! / a.maxScore) * 100;
      weightedSum += scorePercentage * (a.weight / 100);
      totalWeight += a.weight;
    });

    // Normalize to 100% of the current progress
    const currentPercentage = totalWeight > 0 ? (weightedSum / (totalWeight / 100)) : 0;
    
    return {
      percentage: Math.round(currentPercentage * 100) / 100,
      totalWeightProcessed: totalWeight
    };
  }
}
