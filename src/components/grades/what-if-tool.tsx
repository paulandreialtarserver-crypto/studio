"use client";

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Sparkles, Loader2, Target } from "lucide-react";
import { studentWhatIfScenario, type StudentWhatIfScenarioOutput } from "@/ai/flows/student-what-if-scenario";
import type { Student, GradingScaleEntry } from "@/app/lib/grade-types";
import { GradeCalculator } from "@/app/lib/grade-calculator";

interface WhatIfToolProps {
  student: Student;
  scale: GradingScaleEntry[];
}

export function WhatIfTool({ student, scale }: WhatIfToolProps) {
  const [targetGrade, setTargetGrade] = useState<string>("90");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<StudentWhatIfScenarioOutput | null>(null);

  const handleCalculate = async () => {
    setLoading(true);
    const { percentage, totalWeightProcessed } = GradeCalculator.calculateCurrentGrade(student.assignments);
    const remaining = student.assignments
      .filter(a => a.score === undefined)
      .map(a => ({
        name: a.name,
        weight: a.weight,
        maxScore: a.maxScore
      }));

    try {
      const output = await studentWhatIfScenario({
        currentGradePercentage: percentage,
        currentGradeWeight: totalWeightProcessed,
        remainingAssignments: remaining,
        desiredFinalGradePercentage: parseFloat(targetGrade),
        gradingScale: scale
      });
      setResult(output);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card className="border-primary/20 shadow-lg overflow-hidden">
      <div className="h-1 bg-primary w-full" />
      <CardHeader>
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-primary" />
          <CardTitle className="font-headline">AI What-If Tool</CardTitle>
        </div>
        <CardDescription>Plan your future scores to reach your goals.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="target">Desired Final Grade %</Label>
          <div className="flex gap-2">
            <Input 
              id="target"
              type="number"
              value={targetGrade}
              onChange={(e) => setTargetGrade(e.target.value)}
              placeholder="e.g. 90"
              className="max-w-[120px]"
            />
            <Button onClick={handleCalculate} disabled={loading} className="w-full bg-accent hover:bg-accent/90">
              {loading ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : <Target className="mr-2 h-4 w-4" />}
              Analyze Strategy
            </Button>
          </div>
        </div>

        {result && (
          <div className="mt-6 p-4 rounded-lg bg-primary/5 border border-primary/10 space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
            <p className="text-sm italic leading-relaxed text-foreground/90">
              "{result.message}"
            </p>
            
            {result.hypotheticalScores && result.hypotheticalScores.length > 0 && (
              <div className="space-y-2">
                <h4 className="text-xs font-bold uppercase tracking-widest text-primary">Required Scores:</h4>
                <div className="grid gap-2">
                  {result.hypotheticalScores.map((h, i) => (
                    <div key={i} className="flex justify-between items-center text-sm p-2 bg-white rounded border">
                      <span className="font-medium">{h.assignmentName}</span>
                      <span className="font-mono text-accent">
                        {h.requiredScore} / {h.maxScore}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
