"use client";

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Settings } from "lucide-react";
import type { GradingScaleEntry } from "@/app/lib/grade-types";

interface GradingScaleConfigProps {
  scale: GradingScaleEntry[];
  onScaleChange: (newScale: GradingScaleEntry[]) => void;
}

export function GradingScaleConfig({ scale, onScaleChange }: GradingScaleConfigProps) {
  const handleChange = (index: number, value: string) => {
    const numValue = parseFloat(value) || 0;
    const newScale = [...scale];
    newScale[index] = { ...newScale[index], minPercentage: numValue };
    onScaleChange(newScale);
  };

  return (
    <Card className="w-full">
      <CardHeader className="flex flex-row items-center gap-2">
        <Settings className="h-5 w-5 text-primary" />
        <CardTitle className="font-headline text-lg">Grading Scale</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
          {scale.map((entry, idx) => (
            <div key={entry.grade} className="space-y-2">
              <Label htmlFor={`scale-${entry.grade}`} className="text-xs uppercase tracking-wider text-muted-foreground">
                Grade {entry.grade} (%)
              </Label>
              <Input
                id={`scale-${entry.grade}`}
                type="number"
                value={entry.minPercentage}
                onChange={(e) => handleChange(idx, e.target.value)}
                min="0"
                max="100"
                className="text-center"
              />
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
