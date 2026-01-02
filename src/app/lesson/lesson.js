// src/data/lessons.js

export const lessons = [
  { 
    id: 'math_01', 
    title: 'Logique Booléenne', 
    category: 'math', 
    level: 1, 
    type: 'reading',
    // ID de la vidéo YouTube (ex: https://www.youtube.com/watch?v=gI-qXk7XojA -> gI-qXk7XojA)
    videoId: 'gI-qXk7XojA', 
    content: `
      # Le Langage des Machines
      Les ordinateurs ne comprennent pas le français. Ils ne comprennent même pas les chiffres comme 1, 2 ou 3.
      Ils ne comprennent que l'**État**. Le courant passe-t-il ? (ON) Ou ne passe-t-il pas ? (OFF)
      
      * **1** = ON = Vrai (True)
      * **0** = OFF = Faux (False)
      
      C'est ce qu'on appelle le **Binaire**.
    `,
    challenge: "Quelle est la valeur binaire de 'Faux' ?",
    options: ["0", "1", "10", "null"],
    correctAnswer: "1"
  },
  { 
    id: 'ai_01', 
    title: 'Qu\'est-ce que l\'IA ?', 
    category: 'ai', 
    level: 1, 
    type: 'reading',
    videoId: '2ePf9rue1Ao', // Vidéo "What is Artificial Intelligence?"
    content: "L'IA n'est pas de la magie. C'est des mathématiques qui apprennent des modèles...",
    challenge: "Lequel N'EST PAS un type d'IA ?",
    options: ["Machine Learning", "Deep Learning", "Magie Noire", "Réseaux de neurones"],
    correctAnswer: "Magie Noire"
  },
  { 
    id: 'python_01', 
    title: 'Votre Premier Script', 
    category: 'cyber',
    level: 1, 
    type: 'code',
    videoId: null, // Pas de vidéo pour celui-ci, c'est de la pratique pure
    content: "En Python, on utilise la fonction print() pour parler à l'utilisateur.",
    embedUrl: "https://trinket.io/embed/python3/a5e2189838" 
  }
];