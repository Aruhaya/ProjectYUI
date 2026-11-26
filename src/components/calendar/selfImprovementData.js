export const MODULE_CATEGORIES = [
  {
    id: 'language',
    title: 'POLYGLOT DOJO',
    category: 'Language Learning',
    icon: 'Globe',
    accent: '#93c5fd',
    accentText: 'text-blue-400',
    borderColor: 'border-blue-400',
    desc: 'Interactive multi-language drills & flashcard engine',
    features: [
      { id: 'langSelector', label: 'Language & Target Level Switcher' },
      { id: 'flashcardDrill', label: 'Interactive Flashcard Learning Interface' },
      { id: 'dailyGrammar', label: 'Daily Grammar & Sentence Pattern' },
      { id: 'vocabMastery', label: 'Vocab Mastery XP & Daily Target' },
      { id: 'quickQuiz', label: 'Instant Knowledge Check Quiz' }
    ]
  },
  {
    id: 'workout',
    title: 'STRENGTH MATRIX',
    category: 'Workout & Fitness',
    icon: 'Flame',
    accent: '#fdba74',
    accentText: 'text-amber-400',
    borderColor: 'border-amber-400',
    desc: 'Sets, reps, PR tonnage & exercise telemetry',
    features: [
      { id: 'exerciseSelector', label: 'Exercise Selector & Movement Switcher' },
      { id: 'repSetTracker', label: 'Reps & Sets Live Incrementer' },
      { id: 'prWeightTracker', label: 'PR Weight & Load Gauge' },
      { id: 'volumeCalculator', label: 'Total Volume Tonnage Estimator' },
      { id: 'restTimer', label: 'Tactical Rest Interval Timer' }
    ]
  },
  {
    id: 'code',
    title: 'DEV ARENA',
    category: 'Coding & Algorithms',
    icon: 'Code',
    accent: '#86efac',
    accentText: 'text-emerald-400',
    borderColor: 'border-emerald-400',
    desc: 'Multi-platform problem tracker & commit matrix',
    features: [
      { id: 'platformSelector', label: 'Platform Hub (GitHub, LeetCode, Codeforces)' },
      { id: 'problemCounter', label: 'Difficulty Solved Counts (Easy/Med/Hard)' },
      { id: 'commitGrid', label: 'Interactive 30-Day Contribution Grid' },
      { id: 'ratingTracker', label: 'Contest / Skill Rating Tracker' },
      { id: 'algoPrompt', label: 'Daily Algorithmic Focus Prompt' }
    ]
  },
  {
    id: 'art',
    title: 'CREATIVE STUDIO',
    category: 'Art & Design',
    icon: 'Palette',
    accent: '#f472b6',
    accentText: 'text-pink-400',
    borderColor: 'border-pink-400',
    desc: 'Sketch prompts, gesture timer & color study',
    features: [
      { id: 'dailyPrompt', label: 'Daily Creative Sketch Prompt' },
      { id: 'gestureTimer', label: '2-Minute Gesture Drawing Quick-Timer' },
      { id: 'paletteStudio', label: 'Dynamic Cyber/Pastel Palette Generator' },
      { id: 'studyTracker', label: 'Art Foundations Study Logger' },
      { id: 'projectProgress', label: 'Portfolio Canvas Progress Tracker' }
    ]
  },
  {
    id: 'music',
    title: 'AUDITORY LAB',
    category: 'Music & Audio Theory',
    icon: 'Music',
    accent: '#c084fc',
    accentText: 'text-purple-400',
    borderColor: 'border-purple-400',
    desc: 'Interactive metronome, scales & repertoire log',
    features: [
      { id: 'metronome', label: 'Interactive Audio/Visual Metronome (BPM)' },
      { id: 'instrumentSelector', label: 'Instrument Profile Switcher' },
      { id: 'dailyScale', label: 'Daily Scale & Arpeggio Drill' },
      { id: 'practiceMinutes', label: 'Practice Session Timer & Minutes' },
      { id: 'repertoireQueue', label: 'Song & Piece Mastery Checklist' }
    ]
  },
  {
    id: 'reading',
    title: 'BOOK VAULT',
    category: 'Reading & Literacy',
    icon: 'BookOpen',
    accent: '#38bdf8',
    accentText: 'text-sky-400',
    borderColor: 'border-sky-400',
    desc: 'Active book reading tracker, pages & takeaways',
    features: [
      { id: 'bookSelector', label: 'Active Book Title & Author Tracker' },
      { id: 'pageProgress', label: 'Page Progress Bar & Percentage' },
      { id: 'readingSpeed', label: 'Estimated Reading Speed (WPM)' },
      { id: 'keyQuotes', label: 'Key Quotes & Mind Takeaways' },
      { id: 'annualGoal', label: 'Annual Reading Goal Milestone' }
    ]
  },
  {
    id: 'focus',
    title: 'DEEP WORK CHAMBER',
    category: 'Productivity & Focus',
    icon: 'Timer',
    accent: '#fbbf24',
    accentText: 'text-yellow-400',
    borderColor: 'border-yellow-400',
    desc: 'Pomodoro focus timer, flow blocks & distraction log',
    features: [
      { id: 'pomoTimer', label: 'Pomodoro Interval Focus Timer' },
      { id: 'sessionCounter', label: 'Completed Flow Blocks Counter' },
      { id: 'distractionLog', label: 'Distraction & Interruption Log' },
      { id: 'ambientPreset', label: 'Ambient Noise Frequency Selector' },
      { id: 'dailyHoursGoal', label: 'Daily Deep Work Hours Gauge' }
    ]
  },
  {
    id: 'finance',
    title: 'WEALTH COMMAND',
    category: 'Personal Finance',
    icon: 'Coins',
    accent: '#34d399',
    accentText: 'text-teal-400',
    borderColor: 'border-teal-400',
    desc: 'Expense logger, savings milestones & discipline',
    features: [
      { id: 'dailyExpense', label: 'Daily Spend Quick-Logger' },
      { id: 'budgetRemaining', label: 'Budget Remaining Burn Rate Gauge' },
      { id: 'savingsGoal', label: 'Savings Milestone Progress Bar' },
      { id: 'noSpendStreak', label: 'No-Spend Day Streak Tracker' },
      { id: 'disciplineRating', label: 'Financial Discipline Self-Rating' }
    ]
  },
  {
    id: 'mindset',
    title: 'STOIC JOURNAL',
    category: 'Mindset & Stoicism',
    icon: 'Compass',
    accent: '#a78bfa',
    accentText: 'text-indigo-400',
    borderColor: 'border-indigo-400',
    desc: 'Stoic reflections, prime intention & evening review',
    features: [
      { id: 'dailyStoic', label: 'Daily Stoic Quote & Principle' },
      { id: 'morningFocus', label: 'Prime Objective Core Focus Input' },
      { id: 'eveningWins', label: 'Evening Review: 3 Key Victories' },
      { id: 'clarityRating', label: 'Mental Clarity & Energy Level' },
      { id: 'reframingExercise', label: 'Cognitive Action Re-framing' }
    ]
  },
  {
    id: 'notepad',
    title: 'FIELD NOTEPAD',
    category: 'Miscellaneous Achievements',
    icon: 'CheckSquare',
    accent: '#f87171',
    accentText: 'text-rose-400',
    borderColor: 'border-rose-400',
    desc: 'Misc achievement log, scratchpad & bounty XP',
    features: [
      { id: 'achievementsList', label: 'Miscellaneous Achievements Done Log' },
      { id: 'quickScratchpad', label: 'Tactical Quick Scratchpad Note Area' },
      { id: 'pinnedMilestones', label: 'Pinned Priority Milestone Checklist' },
      { id: 'achievementXP', label: 'Misc Achievement Bounty Points' },
      { id: 'notesExporter', label: 'Quick Copy / Export Field Notes' }
    ]
  }
];

// Rich datasets for the teaching and tracking interfaces
export const LANGUAGES_DATA = [
  {
    id: 'jp',
    name: 'Japanese',
    flag: '🇯🇵',
    level: 'JLPT N5 Core',
    cards: [
      { front: '食べる (taberu)', back: 'To eat', note: 'Ichidan verb' },
      { front: '勉強 (benkyou)', back: 'Study / diligence', note: 'Noun / Suru verb' },
      { front: '時間 (jikan)', back: 'Time / hour', note: 'Noun' },
      { front: '速い (hayai)', back: 'Fast / early', note: 'I-adjective' },
      { front: '約束 (yakusoku)', back: 'Promise / pact', note: 'Noun' }
    ],
    grammar: 'A は B です (A wa B desu) — Topic marker [wa] establishes the subject context.',
    quiz: {
      question: 'What does "勉強 (benkyou)" mean?',
      options: ['Exercise', 'Study', 'Travel', 'Breakfast'],
      correct: 1
    }
  },
  {
    id: 'es',
    name: 'Spanish',
    flag: '🇪🇸',
    level: 'A1 Essential',
    cards: [
      { front: 'Aprender', back: 'To learn', note: 'Regular -er verb' },
      { front: 'Siempre', back: 'Always', note: 'Adverb' },
      { front: 'Trabajo', back: 'Work / job', note: 'Masculine noun' },
      { front: 'Fuerza', back: 'Strength / force', note: 'Feminine noun' },
      { front: 'Mañana', back: 'Tomorrow / morning', note: 'Noun / Adverb' }
    ],
    grammar: 'Ser vs. Estar: Use "Ser" for permanent qualities and "Estar" for temporary states/locations.',
    quiz: {
      question: 'How do you say "To learn" in Spanish?',
      options: ['Correr', 'Aprender', 'Dormir', 'Hablar'],
      correct: 1
    }
  },
  {
    id: 'de',
    name: 'German',
    flag: '🇩🇪',
    level: 'A1 Foundations',
    cards: [
      { front: 'Die Disziplin', back: 'Discipline', note: 'Feminine noun (die)' },
      { front: 'Arbeiten', back: 'To work', note: 'Regular verb' },
      { front: 'Der Erfolg', back: 'Success', note: 'Masculine noun (der)' },
      { front: 'Wichtig', back: 'Important', note: 'Adjective' },
      { front: 'Verstehen', back: 'To understand', note: 'Irregular verb' }
    ],
    grammar: 'Verb-Second (V2) Rule: In main clauses, the conjugated verb ALWAYS occupies position 2.',
    quiz: {
      question: 'What article does "Erfolg" (success) take?',
      options: ['Die', 'Der', 'Das', 'Den'],
      correct: 1
    }
  },
  {
    id: 'fr',
    name: 'French',
    flag: '🇫🇷',
    level: 'A1 Conversational',
    cards: [
      { front: 'Comprendre', back: 'To understand', note: 'Irregular verb' },
      { front: 'Le courage', back: 'Courage', note: 'Masculine noun' },
      { front: 'Maintenant', back: 'Now', note: 'Adverb' },
      { front: 'Réussir', back: 'To succeed', note: 'Regular -ir verb' },
      { front: 'Toujours', back: 'Always / still', note: 'Adverb' }
    ],
    grammar: 'Passé Composé: Formed with auxiliary [avoir] or [être] + past participle.',
    quiz: {
      question: 'What does "Toujours" mean?',
      options: ['Never', 'Yesterday', 'Always', 'Soon'],
      correct: 2
    }
  },
  {
    id: 'zh',
    name: 'Mandarin',
    flag: '🇨🇳',
    level: 'HSK 1-2 Core',
    cards: [
      { front: '学习 (xuéxí)', back: 'To study / learn', note: '2nd & 2nd tones' },
      { front: '坚持 (jiānchí)', back: 'To persevere', note: '1st & 2nd tones' },
      { front: '成功 (chénggōng)', back: 'Success / succeed', note: '2nd & 1st tones' },
      { front: '时间 (shíjiān)', back: 'Time', note: '2nd & 1st tones' },
      { front: '朋友 (péngyou)', back: 'Friend', note: '2nd & neutral tone' }
    ],
    grammar: 'Time words (e.g. 今天, 明天) always appear before the main verb or at sentence beginning.',
    quiz: {
      question: 'What is the pinyin for "学习" (to study)?',
      options: ['xuéxí', 'chīfàn', 'kànshū', 'shuōhuà'],
      correct: 0
    }
  },
  {
    id: 'ko',
    name: 'Korean',
    flag: '🇰🇷',
    level: 'TOPIK I',
    cards: [
      { front: '노력 (noryeok)', back: 'Effort / endeavor', note: 'Noun' },
      { front: '성공 (seong-gong)', back: 'Success', note: 'Noun' },
      { front: '공부하다 (gongbuhada)', back: 'To study', note: 'Verb' },
      { front: '오늘 (oneul)', back: 'Today', note: 'Noun / Adverb' },
      { front: '시작 (sijak)', back: 'Start / beginning', note: 'Noun' }
    ],
    grammar: 'SOV Sentence Structure: Subject + Object + Verb (e.g., 저는 한국어를 공부합니다).',
    quiz: {
      question: 'What is the meaning of "공부하다"?',
      options: ['To sleep', 'To eat', 'To study', 'To run'],
      correct: 2
    }
  },
  {
    id: 'ru',
    name: 'Russian',
    flag: '🇷🇺',
    level: 'TRKI A1',
    cards: [
      { front: 'Сила (Sila)', back: 'Strength / power', note: 'Feminine noun' },
      { front: 'Работать (Rabotat)', back: 'To work', note: 'Imperfective verb' },
      { front: 'Успех (Uspekh)', back: 'Success', note: 'Masculine noun' },
      { front: 'Правда (Pravda)', back: 'Truth', note: 'Feminine noun' },
      { front: 'Сейчас (Seychas)', back: 'Now', note: 'Adverb' }
    ],
    grammar: 'Russian has 6 grammatical cases that alter noun and adjective endings by sentence role.',
    quiz: {
      question: 'What does "Сила" mean in Russian?',
      options: ['Speed', 'Strength', 'Water', 'Night'],
      correct: 1
    }
  }
];

export const STOIC_QUOTES = [
  { text: "We suffer more often in imagination than in reality.", author: "Seneca", principle: "Dichotomy of Control" },
  { text: "The impediment to action advances action. What stands in the way becomes the way.", author: "Marcus Aurelius", principle: "Amor Fati" },
  { text: "No man is free who is not master of himself.", author: "Epictetus", principle: "Self-Sovereignty" },
  { text: "Waste no more time arguing what a good man should be. Be one.", author: "Marcus Aurelius", principle: "Immediate Action" },
  { text: "He who fears death will never do anything worthy of a man who is alive.", author: "Seneca", principle: "Memento Mori" }
];

export const ART_PROMPTS = [
  "Mecha Cyber-Prosthetic Arm (Anatomy & Mechanical joints)",
  "Atmospheric High-Contrast Rainy Streetlamp in Dark Alley",
  "1-Point Perspective Sci-Fi Corridor with Hologram Signs",
  "Dynamic Folded Drapery & Fabric Study on Seated Figure",
  "Expressive Silhouette Hero Stance with Backlit Glow"
];

export const MUSIC_SCALES = [
  { name: 'A Minor Pentatonic', notes: 'A - C - D - E - G', mood: 'Blues / Rock Soloing' },
  { name: 'D Dorian Mode', notes: 'D - E - F - G - A - B - C', mood: 'Smooth Jazz / Melodic' },
  { name: 'E Harmonic Minor', notes: 'E - F# - G - A - B - C - D#', mood: 'Neoclassical / Exotic' },
  { name: 'C Major Diatonic', notes: 'C - D - E - F - G - A - B', mood: 'Fundamental Harmony' }
];

export const DEFAULT_SELF_IMPROVEMENT_STATE = {
  activeModuleIds: ['workout', 'code', 'language'], // The 3 selected cards
  configs: {
    language: { langSelector: true, flashcardDrill: true, dailyGrammar: true, vocabMastery: true, quickQuiz: true },
    workout: { exerciseSelector: true, repSetTracker: true, prWeightTracker: true, volumeCalculator: true, restTimer: true },
    code: { platformSelector: true, problemCounter: true, commitGrid: true, ratingTracker: true, algoPrompt: true },
    art: { dailyPrompt: true, gestureTimer: true, paletteStudio: true, studyTracker: true, projectProgress: true },
    music: { metronome: true, instrumentSelector: true, dailyScale: true, practiceMinutes: true, repertoireQueue: true },
    reading: { bookSelector: true, pageProgress: true, readingSpeed: true, keyQuotes: true, annualGoal: true },
    focus: { pomoTimer: true, sessionCounter: true, distractionLog: true, ambientPreset: true, dailyHoursGoal: true },
    finance: { dailyExpense: true, budgetRemaining: true, savingsGoal: true, noSpendStreak: true, disciplineRating: true },
    mindset: { dailyStoic: true, morningFocus: true, eveningWins: true, clarityRating: true, reframingExercise: true },
    notepad: { achievementsList: true, quickScratchpad: true, pinnedMilestones: true, achievementXP: true, notesExporter: true }
  },
  data: {
    language: {
      activeLang: 'jp',
      cardIndex: 0,
      showBack: false,
      masteredCount: 14,
      dailyGoal: 20
    },
    workout: {
      activeExercise: 'Pull-ups',
      sets: 4,
      reps: 8,
      weight: 14,
      restSecondsLeft: 0,
      exercisesData: {
        'Pull-ups': { reps: 8, sets: 4, weight: 0, pr: 12 },
        'Dumbbell Curls': { reps: 10, sets: 3, weight: 14, pr: 16 },
        'Push-ups': { reps: 25, sets: 4, weight: 0, pr: 35 },
        'Barbell Squats': { reps: 10, sets: 4, weight: 60, pr: 80 },
        'Bench Press': { reps: 8, sets: 4, weight: 55, pr: 70 }
      }
    },
    code: {
      activePlatform: 'LeetCode',
      solvedEasy: 42,
      solvedMedium: 28,
      solvedHard: 6,
      rating: 1450,
      targetRating: 1600,
      tries: 1.4,
      commits: [1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 0, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1]
    },
    art: {
      currentPromptIdx: 0,
      gestureSecondsLeft: 0,
      colorPalette: ['#93c5fd', '#86efac', '#fdba74', '#f472b6', '#c084fc'],
      studiesCompleted: 18,
      projectProgress: 65,
      projectName: 'Neo-Tokyo Cyber Samurai Concept'
    },
    music: {
      bpm: 110,
      isPlaying: false,
      instrument: 'Guitar',
      scaleIdx: 0,
      practiceMinutes: 35,
      targetMinutes: 45,
      pieces: [
        { id: 'm1', title: 'Classical Etude in A Minor', done: true },
        { id: 'm2', title: 'Neon Highway Solo', done: false }
      ]
    },
    reading: {
      title: 'Atomic Habits',
      author: 'James Clear',
      currentPage: 148,
      totalPages: 320,
      wpm: 230,
      quote: 'You do not rise to the level of your goals. You fall to the level of your systems.',
      annualRead: 6,
      annualTarget: 12
    },
    focus: {
      pomoSecondsLeft: 25 * 60,
      isPomoRunning: false,
      isRest: false,
      completedSessions: 3,
      targetSessions: 6,
      distractionsCount: 2,
      ambientPreset: 'Cyber Rain',
      dailyHours: 2.8,
      targetHours: 5.0
    },
    finance: {
      todaySpent: 120,
      dailyBudget: 400,
      savingsCurrent: 12500,
      savingsTarget: 25000,
      noSpendStreak: 4,
      disciplineScore: 4
    },
    mindset: {
      quoteIdx: 1,
      morningObjective: 'Master Discrete Math Logic proofs with undivided concentration.',
      eveningWins: ['Solved 3 Medium LeetCode DP problems', 'Hit 8 strict form pull-ups', 'Zero social media doomscrolling'],
      clarityRating: 8
    },
    notepad: {
      scratchpadText: '• Completed VIT Mechanics Chapter 2 assignment early.\n• Remember to review DLC multiplexer schematics for Friday quiz.',
      bountyXP: 380,
      achievements: [
        { id: 'ach1', title: 'First 10-Pullup Strict Set Cleared', date: 'Yesterday', tag: 'Fitness' },
        { id: 'ach2', title: 'Solved 70+ Problems Milestone in Codebase', date: '3 days ago', tag: 'Tech' },
        { id: 'ach3', title: 'Read 50 Pages in Single Deep Work Block', date: 'This week', tag: 'Mind' }
      ],
      milestones: [
        { id: 'ms1', text: 'Achieve 9.0+ Target SGPA in Theory ESE Matrix', done: false },
        { id: 'ms2', text: 'Complete JLPT N5 100-Vocab Sprint', done: true },
        { id: 'ms3', text: 'Maintain 75%+ Safe Attendance Buffer Across All Subjects', done: true }
      ]
    }
  }
};
