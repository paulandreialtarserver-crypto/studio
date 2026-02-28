import React from 'react';
import { StudentManager } from "@/components/grades/student-manager";
import { GraduationCap } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-background text-foreground font-body p-4 sm:p-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="bg-primary p-2.5 rounded-xl shadow-lg shadow-primary/20">
              <GraduationCap className="h-8 w-8 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">GradeFlow</h1>
              <p className="text-muted-foreground text-sm">Intelligent Academic Performance Tracking</p>
            </div>
          </div>
          <div className="flex gap-2">
            <div className="px-4 py-2 bg-white rounded-lg border shadow-sm text-xs flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              Session Active (Ephemeral Data)
            </div>
          </div>
        </header>

        <StudentManager />
        
        <footer className="pt-8 pb-4 text-center text-muted-foreground text-xs border-t">
          <p>&copy; {new Date().getFullYear()} GradeFlow Academic Tools. Built for performance and clarity.</p>
        </footer>
      </div>
    </main>
  );
}
