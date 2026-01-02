const KEY = 'pact_progress';

// 1. Lire la progression
export const getCompletedLessons = () => {
  if (typeof window === 'undefined') return [];
  const saved = localStorage.getItem(KEY);
  return saved ? JSON.parse(saved) : [];
};

// 2. Sauvegarder une leçon
export const markLessonAsCompleted = (lessonId) => {
  const current = getCompletedLessons();
  if (!current.includes(lessonId)) {
    const updated = [...current, lessonId];
    localStorage.setItem(KEY, JSON.stringify(updated));
  }
};

// 3. (IMPORTANT) Réinitialiser pour le bouton Reset
export const resetProgress = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem(KEY);
  }
};