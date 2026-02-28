"use client";

import React, { useState, useMemo } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Plus, Trash2, GraduationCap, Calculator, ClipboardList, UserPlus } from "lucide-react";
import { v4 as uuidv4 } from 'uuid';
import type { Student, Assignment, GradingScaleEntry } from "@/app/lib/grade-types";
import { GradeCalculator } from "@/app/lib/grade-calculator";
import { GradingScaleConfig } from "./grading-scale-config";
import { WhatIfTool } from "./what-if-tool";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";

export function StudentManager() {
  const [students, setStudents] = useState<Student[]>([]);
  const [gradingScale, setGradingScale] = useState<GradingScaleEntry[]>([
    { grade: 'A', minPercentage: 90 },
    { grade: 'B', minPercentage: 80 },
    { grade: 'C', minPercentage: 70 },
    { grade: 'D', minPercentage: 60 },
    { grade: 'F', minPercentage: 0 },
  ]);
  const [activeStudentId, setActiveStudentId] = useState<string | null>(null);

  const addStudent = () => {
    const newStudent: Student = {
      id: uuidv4(),
      name: "New Student",
      assignments: []
    };
    setStudents([...students, newStudent]);
    setActiveStudentId(newStudent.id);
  };

  const removeStudent = (id: string) => {
    setStudents(students.filter(s => s.id !== id));
    if (activeStudentId === id) setActiveStudentId(null);
  };

  const updateStudentName = (id: string, name: string) => {
    setStudents(students.map(s => s.id === id ? { ...s, name } : s));
  };

  const addAssignment = (studentId: string) => {
    setStudents(students.map(s => {
      if (s.id !== studentId) return s;
      const newAssign: Assignment = {
        id: uuidv4(),
        name: "Assignment",
        weight: 0,
        maxScore: 100
      };
      return { ...s, assignments: [...s.assignments, newAssign] };
    }));
  };

  const updateAssignment = (studentId: string, assignmentId: string, updates: Partial<Assignment>) => {
    setStudents(students.map(s => {
      if (s.id !== studentId) return s;
      return {
        ...s,
        assignments: s.assignments.map(a => a.id === assignmentId ? { ...a, ...updates } : a)
      };
    }));
  };

  const removeAssignment = (studentId: string, assignmentId: string) => {
    setStudents(students.map(s => {
      if (s.id !== studentId) return s;
      return {
        ...s,
        assignments: s.assignments.filter(a => a.id !== assignmentId)
      };
    }));
  };

  const activeStudent = useMemo(() => 
    students.find(s => s.id === activeStudentId), 
  [students, activeStudentId]);

  const activeGrade = useMemo(() => {
    if (!activeStudent) return null;
    const calc = GradeCalculator.calculateCurrentGrade(activeStudent.assignments);
    const letter = GradeCalculator.getLetterGrade(calc.percentage, gradingScale);
    return { ...calc, letter };
  }, [activeStudent, gradingScale]);

  return (
    <div className="grid lg:col-12 lg:grid-cols-12 gap-6 p-2">
      <div className="lg:col-span-4 space-y-6">
        <GradingScaleConfig scale={gradingScale} onScaleChange={setGradingScale} />
        
        <Card className="h-[600px] flex flex-col">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="font-headline flex items-center gap-2">
              <GraduationCap className="h-5 w-5 text-primary" />
              Students
            </CardTitle>
            <Button size="sm" onClick={addStudent} variant="outline" className="border-primary text-primary hover:bg-primary/10">
              <UserPlus className="h-4 w-4 mr-2" /> Add
            </Button>
          </CardHeader>
          <CardContent className="flex-1 p-0">
            <ScrollArea className="h-full px-4 pb-4">
              {students.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-48 text-muted-foreground opacity-50">
                  <UserPlus className="h-12 w-12 mb-2" />
                  <p>No students added yet</p>
                </div>
              ) : (
                <div className="space-y-2 mt-4">
                  {students.map(student => (
                    <div 
                      key={student.id}
                      onClick={() => setActiveStudentId(student.id)}
                      className={`flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-all hover:border-primary/40 ${activeStudentId === student.id ? 'bg-primary/10 border-primary ring-1 ring-primary' : 'bg-white'}`}
                    >
                      <div className="flex-1 min-w-0 mr-2">
                        <Input 
                          value={student.name}
                          onChange={(e) => updateStudentName(student.id, e.target.value)}
                          className="h-8 border-transparent focus:border-border font-medium bg-transparent"
                          onClick={(e) => e.stopPropagation()}
                        />
                      </div>
                      <Button 
                        size="icon" 
                        variant="ghost" 
                        className="h-8 w-8 text-destructive opacity-40 hover:opacity-100"
                        onClick={(e) => {
                          e.stopPropagation();
                          removeStudent(student.id);
                        }}
                      >
                        <Trash2 className="h-4 w-4" />
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </ScrollArea>
          </CardContent>
        </Card>
      </div>

      <div className="lg:col-span-8 space-y-6">
        {activeStudent ? (
          <>
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="shadow-sm">
                <CardHeader>
                  <CardTitle className="font-headline text-lg flex items-center gap-2">
                    <ClipboardList className="h-5 w-5 text-primary" />
                    Assignments
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="max-h-[400px] overflow-auto space-y-3 pr-2">
                    {activeStudent.assignments.length === 0 && (
                      <p className="text-sm text-center text-muted-foreground py-10 border-2 border-dashed rounded-lg">
                        Add assignments to calculate grades
                      </p>
                    )}
                    {activeStudent.assignments.map(assign => (
                      <div key={assign.id} className="grid grid-cols-12 gap-2 items-end p-3 rounded-lg border bg-secondary/20">
                        <div className="col-span-4">
                          <Label className="text-[10px] uppercase text-muted-foreground">Name</Label>
                          <Input 
                            value={assign.name}
                            onChange={(e) => updateAssignment(activeStudent.id, assign.id, { name: e.target.value })}
                            className="h-8 text-xs"
                          />
                        </div>
                        <div className="col-span-2">
                          <Label className="text-[10px] uppercase text-muted-foreground">Wght%</Label>
                          <Input 
                            type="number"
                            value={assign.weight}
                            onChange={(e) => updateAssignment(activeStudent.id, assign.id, { weight: parseFloat(e.target.value) || 0 })}
                            className="h-8 text-xs"
                          />
                        </div>
                        <div className="col-span-2">
                          <Label className="text-[10px] uppercase text-muted-foreground">Score</Label>
                          <Input 
                            type="number"
                            value={assign.score ?? ''}
                            placeholder="-"
                            onChange={(e) => updateAssignment(activeStudent.id, assign.id, { score: e.target.value === '' ? undefined : parseFloat(e.target.value) })}
                            className="h-8 text-xs"
                          />
                        </div>
                        <div className="col-span-2">
                          <Label className="text-[10px] uppercase text-muted-foreground">Max</Label>
                          <Input 
                            type="number"
                            value={assign.maxScore}
                            onChange={(e) => updateAssignment(activeStudent.id, assign.id, { maxScore: parseFloat(e.target.value) || 1 })}
                            className="h-8 text-xs"
                          />
                        </div>
                        <div className="col-span-2 flex justify-end">
                          <Button 
                            size="icon" 
                            variant="ghost" 
                            className="h-8 w-8 text-destructive"
                            onClick={() => removeAssignment(activeStudent.id, assign.id)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                  <Button onClick={() => addAssignment(activeStudent.id)} className="w-full" variant="secondary">
                    <Plus className="h-4 w-4 mr-2" /> Add Assignment
                  </Button>
                </CardContent>
              </Card>

              <div className="space-y-6">
                <Card className="bg-primary text-primary-foreground overflow-hidden">
                  <CardHeader className="pb-2">
                    <CardTitle className="font-headline flex items-center gap-2">
                      <Calculator className="h-5 w-5" />
                      Current Standing
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="flex items-baseline justify-between">
                      <span className="text-4xl font-bold">{activeGrade?.percentage ?? 0}%</span>
                      <Badge variant="secondary" className="text-xl px-3 py-1 font-bold bg-white/20 border-none text-white">
                        Grade {activeGrade?.letter ?? 'N/A'}
                      </Badge>
                    </div>
                    <Separator className="bg-white/20" />
                    <div className="text-xs text-white/80">
                      Progress: {activeGrade?.totalWeightProcessed}% of total course weight accounted for.
                    </div>
                  </CardContent>
                </Card>

                <WhatIfTool student={activeStudent} scale={gradingScale} />
              </div>
            </div>
          </>
        ) : (
          <div className="h-full flex items-center justify-center p-12 text-center border-2 border-dashed rounded-xl bg-white/50">
            <div className="max-w-xs">
              <GraduationCap className="h-12 w-12 mx-auto text-primary mb-4 opacity-20" />
              <h3 className="font-headline text-xl font-bold mb-2">Select a Student</h3>
              <p className="text-muted-foreground text-sm">
                Pick a student from the list or add a new one to begin tracking grades and using AI insights.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
