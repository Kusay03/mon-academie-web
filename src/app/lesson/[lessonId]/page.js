"use client";
import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { lessons } from '@/data/lessons'; 
import { markLessonAsCompleted } from '@/utils/storage';
import ReactMarkdown from 'react-markdown';

export default function LessonPage() {
  const params = useParams();
  const router = useRouter();
  
  const [lesson, setLesson] = useState(null);
  const [activeVideoId, setActiveVideoId] = useState(null); // La vidéo qui joue actuellement
  
  const [selectedOption, setSelectedOption] = useState(null);
  const [feedback, setFeedback] = useState(null);

  // 1. Charger la leçon
  useEffect(() => {
    const found = lessons.find(l => l.id === params.lessonId);
    if (found) {
      setLesson(found);
      // Si c'est une playlist, on lance la première vidéo par défaut
      if (found.videos && found.videos.length > 0) {
        setActiveVideoId(found.videos[0].id);
      } 
      // Sinon, on prend l'ancien format (videoId unique)
      else if (found.videoId) {
        setActiveVideoId(found.videoId);
      }
    } else {
      router.push('/');
    }
  }, [params.lessonId, router]);

  const handleCheck = () => {
    if (!selectedOption) return;
    if (selectedOption === lesson.correctAnswer) {
      setFeedback('success');
      markLessonAsCompleted(lesson.id);
    } else {
      setFeedback('error');
    }
  };

  if (!lesson) return <div className="text-white p-10">Chargement...</div>;

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 flex flex-col items-center p-6 font-sans">
      
      {/* HEADER */}
      <div className="w-full max-w-4xl flex justify-between items-center mb-6 border-b border-slate-800 pb-4">
        <button onClick={() => router.push('/')} className="text-slate-500 hover:text-white transition-colors font-mono text-sm">
          ← RETOUR Q.G.
        </button>
        <span className="uppercase tracking-widest text-xs text-slate-600 font-bold">
          {lesson.category} // {lesson.title}
        </span>
      </div>

      <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        
        {/* COLONNE GAUCHE (2/3) : LE LECTEUR VIDÉO */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <div className="w-full aspect-video bg-black rounded-xl overflow-hidden shadow-2xl border border-slate-800">
            {activeVideoId ? (
              <iframe 
                width="100%" height="100%" 
                src={`https://www.youtube.com/embed/${activeVideoId}`} 
                title="Lesson Video" frameBorder="0" allowFullScreen
              ></iframe>
            ) : (
              <div className="flex items-center justify-center h-full text-slate-600">Aucune vidéo disponible</div>
            )}
          </div>
          
          {/* Titre et Description Markdown */}
          <div className="bg-slate-900/50 p-6 rounded-xl border border-slate-800/50">
            <h1 className="text-2xl font-bold text-white mb-4">{lesson.title}</h1>
            <div className="prose prose-invert prose-sm max-w-none text-slate-400">
              <ReactMarkdown>{lesson.content}</ReactMarkdown>
            </div>
          </div>
        </div>

        {/* COLONNE DROITE (1/3) : LA PLAYLIST & LE QUIZ */}
        <div className="flex flex-col gap-6">

          {/* 1. LA PLAYLIST (S'affiche seulement s'il y a plusieurs vidéos) */}
          {lesson.videos && (
            <div className="bg-slate-900 border border-slate-800 rounded-xl overflow-hidden">
              <div className="p-3 bg-slate-950 border-b border-slate-800 text-xs font-bold text-slate-500 uppercase tracking-wider">
                Chapitres du cours
              </div>
              <div className="divide-y divide-slate-800">
                {lesson.videos.map((vid, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveVideoId(vid.id)}
                    className={`w-full p-4 text-left flex items-center gap-3 transition-colors ${
                      activeVideoId === vid.id 
                        ? 'bg-indigo-900/20 text-indigo-300' 
                        : 'hover:bg-slate-800 text-slate-400'
                    }`}
                  >
                    <span className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs font-mono border ${
                       activeVideoId === vid.id ? 'border-indigo-500 bg-indigo-500 text-white' : 'border-slate-600 text-slate-600'
                    }`}>
                      {index + 1}
                    </span>
                    <span className="text-sm font-medium line-clamp-1">{vid.title}</span>
                    {activeVideoId === vid.id && <span className="ml-auto text-xs animate-pulse">▶</span>}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* 2. LE QUIZ DE VALIDATION */}
          {lesson.challenge && (
            <div className="bg-gradient-to-b from-slate-900 to-slate-950 border border-indigo-900/30 p-6 rounded-xl relative overflow-hidden">
              {/* Effet néon */}
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-indigo-500 to-transparent opacity-50"></div>
              
              <h3 className="text-sm font-bold text-indigo-400 mb-4 font-mono uppercase">
                &gt; Validation des acquis
              </h3>
              <p className="text-white text-sm mb-4 font-medium">{lesson.challenge}</p>

              <div className="grid gap-2 mb-6">
                {lesson.options && lesson.options.map((option, idx) => (
                  <button
                    key={idx}
                    onClick={() => { setSelectedOption(option); setFeedback(null); }}
                    className={`
                      p-3 rounded text-left text-sm transition-all border
                      ${selectedOption === option 
                        ? 'bg-indigo-600 text-white border-indigo-500' 
                        : 'bg-slate-800 text-slate-400 border-transparent hover:border-slate-600'}
                    `}
                  >
                    {option}
                  </button>
                ))}
              </div>

              <button
                onClick={handleCheck}
                disabled={!selectedOption || feedback === 'success'}
                className={`
                  w-full py-3 rounded font-bold tracking-wider text-xs uppercase transition-all
                  ${feedback === 'success' 
                    ? 'bg-green-600 text-white' 
                    : 'bg-white text-black hover:bg-indigo-50'}
                `}
              >
                {feedback === 'success' ? 'Module Validé ✅' : 'Confirmer la réponse'}
              </button>
              
              {feedback === 'success' && (
                 <p className="text-center mt-3 text-xs text-green-400">Progression sauvegardée.</p>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}