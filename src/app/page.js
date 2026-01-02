// src/app/page.js
import TechTree from './components/TechTree';
import Dashboard from './components/Dashboard'; // On importe le nouveau composant
import { lessons } from '@/data/lessons'; // Pour compter le total

export default function Home() {
  return (
    <main className="min-h-screen bg-slate-950 flex flex-col items-center pt-10">
      
      {/* 1. Le Dashboard (qui reçoit le nombre total de leçons) */}
      <Dashboard totalLessons={lessons.length} />

      {/* 2. L'Arbre Tech (Ton menu principal) */}
      <TechTree />
      
    </main>
  );
}