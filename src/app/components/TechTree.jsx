"use client";
import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { lessons } from '@/data/lessons';
import { getCompletedLessons } from '@/utils/storage';

export default function TechTree() {
  const [completedIds, setCompletedIds] = useState([]);
  const [unlockedLevel, setUnlockedLevel] = useState(1);

  // Au chargement, on calcule quel niveau est débloqué
  useEffect(() => {
    const done = getCompletedLessons();
    setCompletedIds(done);

    // Vérification : A-t-on fini le niveau 1 ?
    const level1Lessons = lessons.filter(l => l.level === 1);
    const isLevel1Complete = level1Lessons.every(l => done.includes(l.id));

    // Vérification : A-t-on fini le niveau 2 ?
    const level2Lessons = lessons.filter(l => l.level === 2);
    const isLevel2Complete = level2Lessons.every(l => done.includes(l.id));

    let currentUnlock = 1;
    if (isLevel1Complete) currentUnlock = 2;
    if (isLevel1Complete && isLevel2Complete) currentUnlock = 3;

    setUnlockedLevel(currentUnlock);
  }, []);

  // Fonction pour savoir si un noeud spécifique est verrouillé
  const isLocked = (level) => {
    return level > unlockedLevel;
  };

  // Fonction pour savoir si une leçon est déjà finie
  const isCompleted = (id) => {
    return completedIds.includes(id);
  };

  return (
    <div className="w-full max-w-5xl p-4 pb-20">
      
      {/* NIVEAU 3 */}
      <div className="flex justify-center gap-12 mb-20 relative z-10">
        {lessons.filter(l => l.level === 3).map(lesson => (
           <Node 
             key={lesson.id} 
             lesson={lesson} 
             locked={isLocked(3)} 
             completed={isCompleted(lesson.id)} 
           />
        ))}
      </div>

      {/* NIVEAU 2 */}
      <div className="flex justify-center gap-12 mb-20 relative z-10">
        {lessons.filter(l => l.level === 2).map(lesson => (
           <Node 
             key={lesson.id} 
             lesson={lesson} 
             locked={isLocked(2)} 
             completed={isCompleted(lesson.id)}
           />
        ))}
      </div>

      {/* NIVEAU 1 */}
      <div className="flex justify-center gap-12 relative z-10">
        {lessons.filter(l => l.level === 1).map(lesson => (
           <Node 
             key={lesson.id} 
             lesson={lesson} 
             locked={false} // Le niveau 1 n'est jamais verrouillé
             completed={isCompleted(lesson.id)}
           />
        ))}
      </div>

    </div>
  );
}

// Composant individuel pour une "Bulle" (Node)
function Node({ lesson, locked, completed }) {
  // Couleurs selon la catégorie
  const colors = {
    math: 'border-blue-500 shadow-blue-500/50',
    ai: 'border-green-500 shadow-green-500/50',
    cyber: 'border-red-500 shadow-red-500/50',
    default: 'border-slate-500'
  };

  const colorClass = colors[lesson.category] || colors.default;

  if (locked) {
    return (
      <div className="flex flex-col items-center opacity-50 cursor-not-allowed grayscale">
        <div className="w-24 h-24 rounded-full bg-slate-900 border-4 border-slate-700 flex items-center justify-center mb-4">
          <span className="text-3xl">🔒</span>
        </div>
        <span className="text-slate-500 font-mono text-sm uppercase tracking-widest">Verrouillé</span>
      </div>
    );
  }

  return (
    <Link href={`/lesson/${lesson.id}`} className="flex flex-col items-center group transition-transform hover:scale-110">
      <div className={`
        w-24 h-24 rounded-full bg-slate-900 border-4 flex items-center justify-center mb-4 relative shadow-lg
        ${colorClass}
        ${completed ? 'bg-slate-800' : ''}
      `}>
        {/* Icône au centre */}
        <span className="text-3xl text-white">
            {lesson.category === 'math' && '📐'}
            {lesson.category === 'ai' && '🤖'}
            {lesson.category === 'cyber' && '🛡️'}
        </span>

        {/* Petit badge vert si terminé */}
        {completed && (
            <div className="absolute -top-2 -right-2 bg-green-500 text-white text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center border-2 border-slate-900 z-20">
                ✓
            </div>
        )}
      </div>
      
      <span className={`
        font-bold text-sm bg-slate-900 px-3 py-1 rounded border border-slate-700
        ${completed ? 'text-green-400' : 'text-slate-300'}
      `}>
        {lesson.title}
      </span>
    </Link>
  );
}