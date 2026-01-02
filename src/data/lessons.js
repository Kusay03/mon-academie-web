// src/data/lessons.js

export const lessons = [
  // =========================================
  // NIVEAU 1 : FONDATIONS
  // =========================================
  {
    id: 'math_01',
    title: 'Logique & Binaire',
    category: 'math',
    level: 1,
    // ID de la vidéo YouTube (ce qui est après "v=" dans l'URL)
    videoId: 'LpuPe81bc2w', 
    content: `
### Comprendre le langage machine
Dans cette vidéo, nous allons voir pourquoi les ordinateurs utilisent des 0 et des 1.
Regardez attentivement pour comprendre la différence entre le courant qui passe (1) et qui ne passe pas (0).
    `,
    challenge: "Si le courant passe dans un transistor, quelle est la valeur binaire ?",
    options: ["0", "1", "2", "Null"],
    correctAnswer: "1"
  },
  {
    id: 'ai_01',
    title: 'Introduction à l\'IA',
    category: 'ai',
    level: 1,
    videoId: '2ePf9rue1Ao', // Vidéo "C'est quoi l'IA ?"
    content: `
### L'intelligence n'est pas magique
L'IA est partout : dans vos téléphones, vos voitures, et même vos recommandations Netflix.
Cette vidéo explique la différence entre un programme classique et une Intelligence Artificielle.
    `,
    challenge: "Contrairement à un programme classique, que fait une IA ?",
    options: ["Elle explose", "Elle apprend de ses erreurs", "Elle dort la nuit", "Elle ne fait rien"],
    correctAnswer: "Elle apprend de ses erreurs"
  },
  {
    id: 'cyber_01',
    title: 'Dangers d\'Internet',
    category: 'cyber',
    level: 1,
    videoId: 'yrR38N50qF8', // Vidéo prévention cyber
    content: `
### Protégez votre vie numérique
Avant d'attaquer, il faut savoir se défendre. Le phishing (hameçonnage) est la technique la plus courante pour voler vos mots de passe.
    `,
    challenge: "Qu'est-ce que le Phishing ?",
    options: ["Un sport aquatique", "Une technique pour voler des infos via un faux mail", "Un logiciel antivirus", "Une marque d'ordinateur"],
    correctAnswer: "Une technique pour voler des infos via un faux mail"
  },

  // =========================================
  // NIVEAU 2 : INTERSECTION
  // =========================================
  { 
    id: 'python_01', 
    title: 'Scripting Python', 
    category: 'ai', 
    level: 2, 
    // NOUVEAU : Une liste de vidéos au lieu d'une seule
    videos: [
      { title: "1. Installation & Setup", id: "YYXdXT2l-Gg" }, 
      { title: "2. Les Variables", id: "f7UKmfl1t1I" },
      { title: "3. Les Boucles (Loops)", id: "WXzW3c8w2b8" }
    ],
    content: `
### Cours complet Python
Ce module contient 3 vidéos essentielles. Regardez-les dans l'ordre pour comprendre comment structurer un script.

Une fois que vous avez vu les vidéos, passez le test ci-dessous pour valider le module.
    `,
    challenge: "En Python, quelle boucle utilise-t-on pour répéter une action un nombre précis de fois ?",
    options: ["if / else", "for", "while", "repeat"],
    correctAnswer: "for"
  },
  {
    id: 'net_01',
    title: 'Comment marche le Web',
    category: 'cyber',
    level: 2,
    videoId: 'hJHvdBlSxug', // Vidéo "How the Internet Works"
    content: `
### Les câbles sous-marins
Internet n'est pas un nuage, c'est un ensemble de câbles physiques qui relient des serveurs entre eux.
Découvrez le rôle de l'adresse IP et des serveurs DNS.
    `,
    challenge: "A quoi sert une adresse IP ?",
    options: ["À identifier un appareil sur le réseau", "À payer sur Amazon", "À refroidir l'ordinateur", "À rien"],
    correctAnswer: "À identifier un appareil sur le réseau"
  },
  {
    id: 'algo_01',
    title: 'Pensée Algorithmique',
    category: 'math',
    level: 2,
    videoId: '6hfOvs8pY1k', // Vidéo Algorithme
    content: `
### Penser comme un ordi
Un algorithme est une suite d'étapes pour résoudre un problème. Comme une recette de cuisine.
Si vous oubliez une étape, le résultat sera faux.
    `,
    challenge: "Un algorithme doit être...",
    options: ["Imprécis et vague", "Rapide mais faux", "Une suite d'instructions précises", "Écrit en rouge"],
    correctAnswer: "Une suite d'instructions précises"
  },

  // =========================================
  // NIVEAU 3 : MAÎTRISE
  // =========================================
  {
    id: 'ml_01',
    title: 'Machine Learning',
    category: 'ai',
    level: 3,
    videoId: 'ukzFI9rgwfU', // Intro Machine Learning
    content: `
### Entraîner le modèle
Au lieu de coder les règles, on donne les réponses à la machine et elle devine les règles.
C'est la base de la reconnaissance faciale et de ChatGPT.
    `,
    challenge: "En apprentissage supervisé (Supervised Learning), que donne-t-on à la machine ?",
    options: ["Des données étiquetées (exemples)", "Juste des chiffres au hasard", "Le code complet", "Une punition"],
    correctAnswer: "Des données étiquetées (exemples)"
  },
  {
    id: 'eth_hack',
    title: 'Ethical Hacking',
    category: 'cyber',
    level: 3,
    videoId: 'XLv6M831Dzg', // Intro Kali Linux / Ethical Hacking
    content: `
### Les outils du Hacker
Kali Linux, Metasploit, Wireshark... Découvrez les outils utilisés par les professionnels pour tester la sécurité des entreprises.
    `,
    challenge: "Quel système d'exploitation est le préféré des hackers ?",
    options: ["Windows Vista", "Kali Linux", "Android", "MacOS"],
    correctAnswer: "Kali Linux"
  }
];