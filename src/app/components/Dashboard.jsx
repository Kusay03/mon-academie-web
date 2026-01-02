"use client";
import React, { useState, useEffect } from 'react';
// 1. On importe la fonction resetProgress pour être sûr d'effacer la bonne clé
import { getCompletedLessons, resetProgress } from '@/utils/storage'; 
import { lessons } from '@/data/lessons'; 

export default function Dashboard() {
  const [stats, setStats] = useState({ count: 0, percent: 0, rank: 'Initiate' });
  const [badges, setBadges] = useState([]);
  const [sessionId, setSessionId] = useState('...');

  useEffect(() => {
    setSessionId('LOCAL_USER');

    const completedIds = getCompletedLessons();
    const count = completedIds.length;
    const totalLessons = lessons.length;
    
    const percent = totalLessons > 0 ? Math.round((count / totalLessons) * 100) : 0;

    let rank = "User (Niveau 0)";
    if (percent > 0) rank = "Script Kiddie (Niveau 1)";
    if (percent > 30) rank = "Junior Dev (Niveau 2)";
    if (percent > 60) rank = "SysAdmin (Niveau 3)";
    if (percent >= 100) rank = "THE ARCHITECT (Max)";

    setStats({ count, percent, rank });

    const categories = ['math', 'ai', 'cyber'];
    
    const newBadges = categories.map(cat => {
      const totalInCat = lessons.filter(l => l.category === cat).length;
      const doneInCat = lessons.filter(l => l.category === cat && completedIds.includes(l.id)).length;
      const isEarned = totalInCat > 0 && totalInCat === doneInCat;

      let info = { icon: '❓', name: 'Inconnu', color: 'text-gray-500' };
      if (cat === 'math') info = { icon: '📐', name: 'Architecte Logique', color: 'text-blue-400' };
      if (cat === 'ai') info = { icon: '🤖', name: 'Maître IA', color: 'text-green-400' };
      if (cat === 'cyber') info = { icon: '🛡️', name: 'Gardien Cyber', color: 'text-red-400' };

      return { ...info, isEarned, progress: `${doneInCat}/${totalInCat}` };
    });

    setBadges(newBadges);

  }, []); 

  // --- CORRECTION DU RESET ---
  const handleReset = () => {
    if (confirm("Êtes-vous sûr de vouloir réinitialiser toute la progression ?")) {
      resetProgress(); // On utilise la fonction officielle qui vise la bonne clé ('pact_progress')
      window.location.reload();
    }
  };

  return (
    <div className="w-full max-w-4xl mb-12 z-20">
      <div className="bg-slate-900/80 border border-slate-700 p-6 rounded-2xl shadow-2xl backdrop-blur-sm relative overflow-hidden">
        
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl -mr-32 -mt-32 pointer-events-none"></div>

        <div className="flex flex-col md:flex-row justify-between items-start gap-6 relative z-10">
          
          <div className="flex-1">
            <h2 className="text-slate-400 text-xs font-mono uppercase tracking-widest mb-1">
              Identity Status
            </h2>
            <div className="text-2xl md:text-3xl font-black text-white tracking-tight mb-2">
              {stats.rank}
            </div>
            
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mb-2 max-w-md">
                <div 
                    className="h-full bg-gradient-to-r from-indigo-500 via-purple-500 to-cyan-400 transition-all duration-1000 ease-out"
                    style={{ width: `${stats.percent}%` }}
                ></div>
            </div>
            <div className="flex justify-between items-center max-w-md">
                <div className="text-[10px] font-mono text-slate-500 uppercase">
                    Completion: {stats.percent}% ({stats.count}/{lessons.length})
                </div>
                
                {/* BOUTON RESET */}
                <button 
                  onClick={handleReset}
                  className="text-[10px] text-red-900 hover:text-red-500 hover:underline cursor-pointer transition-colors font-bold"
                >
                  [ RESET SYSTEM ]
                </button>
            </div>
          </div>

          <div className="bg-slate-950/50 p-4 rounded-xl border border-slate-800">
            <h3 className="text-[10px] text-slate-500 uppercase tracking-widest mb-3 font-bold text-center">
              Badges de compétence
            </h3>
            <div className="flex gap-4 justify-center">
              {badges.map((badge, idx) => (
                <div key={idx} className="flex flex-col items-center group relative">
                  <div className={`
                    w-12 h-12 rounded-full flex items-center justify-center text-2xl border-2 transition-all duration-500
                    ${badge.isEarned 
                      ? `${badge.color} border-current bg-slate-800 shadow-[0_0_15px_rgba(255,255,255,0.1)] scale-110` 
                      : 'border-slate-800 text-slate-800 bg-slate-950 opacity-30'} 
                  `}>
                    {badge.isEarned ? badge.icon : '🔒'}
                  </div>
                  <div className="absolute -bottom-8 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap bg-black text-white text-[10px] px-2 py-1 rounded border border-slate-700 pointer-events-none z-20">
                    {badge.name} ({badge.progress})
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}