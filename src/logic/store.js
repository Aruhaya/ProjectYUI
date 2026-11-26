import { useState, useEffect } from 'react';

export const VIT_TIMETABLE = {
  Monday: [
    { id: 'bsc12_mon1', subjectId: 'bsc12', name: 'Engineering Maths-I', type: 'THEORY', prof: 'SCB', room: 'D202', time: '11:15 - 13:15' },
    { 
      id: 'lab_slot_1', 
      name: 'ECOM / EM / DLC Lab Slot', 
      type: 'LAB_SLOT',
      prof: 'MBB / MSM / AP', 
      room: 'M407 / L06B / L14C', 
      time: '13:45 - 15:45',
      labOptions: [
        { id: 'aec01p', name: 'ECOM Lab (Batch 1 - M407 / MBB)' },
        { id: 'esc02p', name: 'EM Lab (Batch 2 - L06B / MSM)' },
        { id: 'esc03p', name: 'DLC Lab (Batch 3 - L14C / AP)' }
      ]
    },
    { id: 'bsc12_mon2', subjectId: 'bsc12', name: 'Engineering Maths-I', type: 'THEORY', prof: 'SCB', room: 'D105', time: '15:45 - 17:45' }
  ],
  Tuesday: [
    { 
      id: 'lab_slot_2', 
      name: 'PHY / ECOM / EM Lab Slot', 
      type: 'LAB_SLOT',
      prof: 'FES / MBB / MSM', 
      room: 'L09A / M208 / M310A', 
      time: '13:45 - 15:45',
      labOptions: [
        { id: 'bsc10p', name: 'Physics Lab (Batch 1 - L09A / FES)' },
        { id: 'aec01p', name: 'ECOM Lab (Batch 2 - M208 / MBB)' },
        { id: 'esc02p', name: 'EM Lab (Batch 3 - M310A / MSM)' }
      ]
    },
    { id: 'wimy', name: 'Wellness (MOJO & Yoga)', type: 'WELLNESS', prof: 'FE3', room: 'VIT-B', time: '15:45 - 16:45', isWellness: true }
  ],
  Wednesday: [
    { id: 'lab_ecom_wed', subjectId: 'aec01p', name: 'ECOM Lab (Batch 3)', type: 'LAB', prof: 'MBB', room: 'M407', time: '11:15 - 13:15' },
    { id: 'do_1', name: 'DO Block', isFree: true, time: '12:15 - 13:15' },
    { id: 'esc02t_wed', subjectId: 'esc02t', name: 'Engineering Mechanics (Theory)', type: 'THEORY', prof: 'MSM', room: 'D302', time: '13:45 - 15:45' }
  ],
  Thursday: [
    { 
      id: 'lab_slot_3', 
      name: 'EM / DLC / PHY Lab Slot', 
      type: 'LAB_SLOT',
      prof: 'MSM / AP / FES', 
      room: 'M312B / L14C / L09A', 
      time: '09:00 - 11:00',
      labOptions: [
        { id: 'esc02p', name: 'EM Lab (Batch 1 - M312B / MSM)' },
        { id: 'esc03p', name: 'DLC Lab (Batch 2 - L14C / AP)' },
        { id: 'bsc10p', name: 'Physics Lab (Batch 3 - L09A / FES)' }
      ]
    },
    { id: 'do_2', name: 'DO Block', isFree: true, time: '10:00 - 11:00' },
    { id: 'aec01t_thu', subjectId: 'aec01t', name: 'Effective Comm. (Theory)', type: 'THEORY', prof: 'MBB', room: 'D304', time: '11:15 - 13:15' },
    { id: 'bsc10t_thu', subjectId: 'bsc10t', name: 'Engineering Physics (Theory)', type: 'THEORY', prof: 'FES (NRD/Renu Mann)', room: 'D304', time: '13:45 - 15:45' },
    { id: 'vsec01p_thu', subjectId: 'vsec01p', name: 'SP Lab', type: 'LAB', prof: 'DVP / PCK / MS', room: 'L06A / L06B / L06C', time: '15:45 - 17:45' }
  ],
  Friday: [
    { 
      id: 'lab_slot_4', 
      name: 'DLC / PHY Lab Slot', 
      type: 'LAB_SLOT',
      prof: 'AP / FES', 
      room: 'L14A / L09A', 
      time: '09:00 - 11:00',
      labOptions: [
        { id: 'esc03p', name: 'DLC Lab (Batch 1 - L14A / AP)' },
        { id: 'bsc10p', name: 'Physics Lab (Batch 2 - L09A / FES)' }
      ]
    },
    { id: 'esc03t_fri', subjectId: 'esc03t', name: 'Digital Logic Circuits (Theory)', type: 'THEORY', prof: 'AP', room: 'D304', time: '11:15 - 13:15' },
    { id: 'vsec01t_fri', subjectId: 'vsec01t', name: 'Structured Prog. (Theory)', type: 'THEORY', prof: 'FE6', room: 'D202', time: '13:45 - 15:45' },
    { id: 'do_3', name: 'DO Block', isFree: true, time: '16:45 - 17:45' }
  ],
  Saturday: [], Sunday: []
};

export const DEFAULT_SUBJECTS = [
  // 1. Engineering Mathematics-I (Theory only, 3 credits, 100 marks)
  {
    id: 'bsc12',
    code: 'BSC12',
    name: 'Engineering Mathematics-I',
    type: 'THEORY',
    credits: 3,
    attended: 0,
    total: 0,
    color: 'text-sao-peach',
    border: 'border-sao-peach',
    targetPoints: 9, // A+
    config: {
      maxMarks: 100,
      maxISA: 20,
      maxMSE: 30,
      maxESE: 50,
      mseMode: 'AVERAGE', // 'AVERAGE' | 'SINGLE' | 'NONE'
      isaRule: 'BEST_10_OF_11' // 'ALL' | 'BEST_10_OF_11'
    },
    marks: {
      assignments: [
        { id: 'asg-m-1', title: 'Tutorial 1', obtained: 9, total: 10 },
        { id: 'asg-m-2', title: 'Tutorial 2', obtained: 8.5, total: 10 }
      ],
      mse1: '',
      mse2: ''
    },
    maxMarks: 100,
    maxISA: 20,
    maxMSE: 30,
    maxESE: 50,
    aap: {
      faculty: 'Dr. S. C. Bhoite (SCB)',
      facultyInitials: 'SCB',
      rooms: 'D202 / D105',
      office: 'D-Building Faculty Room 204',
      batchSplit: 'All Batches (Common Division Lecture)',
      assessmentNotes: 'Best 10 of 11 tutorial/assignments (20 Marks ISA). MSE (30 M) + ESE (50 M).'
    }
  },

  // 2. Structured Programming - Theory (2 credits, 75 marks)
  {
    id: 'vsec01t',
    code: 'VSEC01T',
    name: 'Structured Programming (Theory)',
    type: 'THEORY',
    credits: 2,
    attended: 0,
    total: 0,
    color: 'text-sao-pink',
    border: 'border-sao-pink',
    targetPoints: 9,
    config: {
      maxMarks: 75,
      maxISA: 15,
      maxMSE: 20,
      maxESE: 40,
      mseMode: 'AVERAGE',
      isaRule: 'ALL'
    },
    marks: {
      assignments: [
        { id: 'asg-sp-1', title: 'HackerRank Module 1', obtained: 14, total: 15 }
      ],
      mse1: '',
      mse2: ''
    },
    maxMarks: 75,
    maxISA: 15,
    maxMSE: 20,
    maxESE: 40,
    aap: {
      faculty: 'FE6 / Dr. Digambar Puri (DVP) / Prof. Pallavi Kharat (PCK) / Dr. Mandar Sohoni (MS)',
      facultyInitials: 'FE6 / DVP / PCK / MS',
      rooms: 'D202',
      office: 'Computer Center Cabin 104',
      batchSplit: 'All Batches',
      assessmentNotes: 'HackerRank module contests + quizzes (15 M ISA). MSE-1 & MSE-2 avg (20 M) + ESE (40 M).'
    }
  },

  // 3. Structured Programming - Lab (1 credit, 50 marks)
  {
    id: 'vsec01p',
    code: 'VSEC01P',
    name: 'Structured Programming Lab',
    type: 'LAB',
    credits: 1,
    attended: 0,
    total: 0,
    color: 'text-sao-pink',
    border: 'border-sao-pink',
    targetPoints: 9,
    config: {
      maxMarks: 50,
      maxISA: 25,
      maxMSE: 0,
      maxESE: 25,
      mseMode: 'NONE',
      isaRule: 'ALL'
    },
    marks: {
      assignments: [
        { id: 'asg-splab-1', title: 'Practical 1', obtained: 23, total: 25 }
      ],
      mse1: '',
      mse2: ''
    },
    maxMarks: 50,
    maxISA: 25,
    maxMSE: 0,
    maxESE: 25,
    aap: {
      faculty: 'Dr. Digambar Puri (DVP) / Prof. Pallavi Kharat (PCK) / Dr. Mandar Sohoni (MS)',
      facultyInitials: 'DVP / PCK / MS',
      rooms: 'L06A / L06B / L06C',
      office: 'Software Systems Lab',
      batchSplit: 'Batches 1, 2, 3 split across L06A / L06B / L06C',
      assessmentNotes: 'Weekly practical lab assignments & continuous coding evaluations (25 M ISA). ESE Practical (25 M).'
    }
  },

  // 4. Effective Communication - Theory (2 credits, 75 marks)
  {
    id: 'aec01t',
    code: 'AEC01T',
    name: 'Effective Communication (Theory)',
    type: 'THEORY',
    credits: 2,
    attended: 0,
    total: 0,
    color: 'text-sao-blue',
    border: 'border-sao-blue',
    targetPoints: 9,
    config: {
      maxMarks: 75,
      maxISA: 15,
      maxMSE: 20,
      maxESE: 40,
      mseMode: 'AVERAGE',
      isaRule: 'ALL'
    },
    marks: {
      assignments: [
        { id: 'asg-ecom-1', title: 'Presentation 1', obtained: 13, total: 15 }
      ],
      mse1: '',
      mse2: ''
    },
    maxMarks: 75,
    maxISA: 15,
    maxMSE: 20,
    maxESE: 40,
    aap: {
      faculty: 'Prof. M. B. Bhojane (MBB)',
      facultyInitials: 'MBB',
      rooms: 'D304',
      office: 'M-Building Faculty Room M-404',
      batchSplit: 'All Batches',
      assessmentNotes: 'Speeches, presentations, listening tests & MOOC certificate (15 M ISA). MSE avg (20 M) + ESE (40 M).'
    }
  },

  // 5. Effective Communication - Lab (1 credit, 50 marks)
  {
    id: 'aec01p',
    code: 'AEC01P',
    name: 'Effective Communication Lab',
    type: 'LAB',
    credits: 1,
    attended: 0,
    total: 0,
    color: 'text-sao-blue',
    border: 'border-sao-blue',
    targetPoints: 9,
    config: {
      maxMarks: 50,
      maxISA: 25,
      maxMSE: 0,
      maxESE: 25,
      mseMode: 'NONE',
      isaRule: 'ALL'
    },
    marks: {
      assignments: [
        { id: 'asg-ecomlab-1', title: 'Speech Delivery', obtained: 22, total: 25 }
      ],
      mse1: '',
      mse2: ''
    },
    maxMarks: 50,
    maxISA: 25,
    maxMSE: 0,
    maxESE: 25,
    aap: {
      faculty: 'Prof. M. B. Bhojane (MBB)',
      facultyInitials: 'MBB',
      rooms: 'M407 / Language Lab',
      office: 'M-Building Faculty Room M-404',
      batchSplit: 'Batch split (Wed Batch 3 in M407, Mon/Tue rotational)',
      assessmentNotes: 'Group discussion evaluations, speech delivery & presentation scoring (25 M ISA). ESE Oral/Viva (25 M).'
    }
  },

  // 6. Engineering Mechanics - Theory (2 credits, 75 marks)
  {
    id: 'esc02t',
    code: 'ESC02T',
    name: 'Engineering Mechanics (Theory)',
    type: 'THEORY',
    credits: 2,
    attended: 0,
    total: 0,
    color: 'text-sao-mint',
    border: 'border-sao-mint',
    targetPoints: 9,
    config: {
      maxMarks: 75,
      maxISA: 15,
      maxMSE: 20,
      maxESE: 40,
      mseMode: 'AVERAGE',
      isaRule: 'ALL'
    },
    marks: {
      assignments: [
        { id: 'asg-em-1', title: 'Statics Problem Set', obtained: 13, total: 15 }
      ],
      mse1: '',
      mse2: ''
    },
    maxMarks: 75,
    maxISA: 15,
    maxMSE: 20,
    maxESE: 40,
    aap: {
      faculty: 'Prof. M. S. Mane (MSM)',
      facultyInitials: 'MSM',
      rooms: 'D302',
      office: 'Mechanical Dept Faculty Cabin 306',
      batchSplit: 'All Batches',
      assessmentNotes: 'Tutorial assignments, statics & dynamics conceptual problem sets (15 M ISA). MSE avg (20 M) + ESE (40 M).'
    }
  },

  // 7. Engineering Mechanics - Lab (1 credit, 50 marks)
  {
    id: 'esc02p',
    code: 'ESC02P',
    name: 'Engineering Mechanics Lab',
    type: 'LAB',
    credits: 1,
    attended: 0,
    total: 0,
    color: 'text-sao-mint',
    border: 'border-sao-mint',
    targetPoints: 9,
    config: {
      maxMarks: 50,
      maxISA: 25,
      maxMSE: 0,
      maxESE: 25,
      mseMode: 'NONE',
      isaRule: 'ALL'
    },
    marks: {
      assignments: [
        { id: 'asg-emlab-1', title: 'Force Polygon Experiment', obtained: 23, total: 25 }
      ],
      mse1: '',
      mse2: ''
    },
    maxMarks: 50,
    maxISA: 25,
    maxMSE: 0,
    maxESE: 25,
    aap: {
      faculty: 'Prof. M. S. Mane (MSM)',
      facultyInitials: 'MSM',
      rooms: 'L06B / M310A / M312B',
      office: 'Applied Mechanics Laboratory',
      batchSplit: 'Batch splits across L06B, M310A, and M312B',
      assessmentNotes: 'Practical experiment conduction, force polygon validations & journal submission (25 M ISA). ESE Practical Exam (25 M).'
    }
  },

  // 8. Digital Logic Circuits - Theory (2 credits, 75 marks)
  {
    id: 'esc03t',
    code: 'ESC03T',
    name: 'Digital Logic Circuits (Theory)',
    type: 'THEORY',
    credits: 2,
    attended: 0,
    total: 0,
    color: 'text-sao-purple',
    border: 'border-sao-purple',
    targetPoints: 9,
    config: {
      maxMarks: 75,
      maxISA: 15,
      maxMSE: 20,
      maxESE: 40,
      mseMode: 'AVERAGE',
      isaRule: 'ALL'
    },
    marks: {
      assignments: [
        { id: 'asg-dlc-1', title: 'Boolean Algebra Quiz', obtained: 13.5, total: 15 }
      ],
      mse1: '',
      mse2: ''
    },
    maxMarks: 75,
    maxISA: 15,
    maxMSE: 20,
    maxESE: 40,
    aap: {
      faculty: 'Prof. Archana Patil (AP)',
      facultyInitials: 'AP',
      rooms: 'D304',
      office: 'IT / Electronics Faculty Block Room 212',
      batchSplit: 'All Batches',
      assessmentNotes: 'MSE-1 & MSE-2 averaging + quizzes / Open Book Test (OBT) (15 M ISA). MSE avg (20 M) + ESE (40 M).'
    }
  },

  // 9. Digital Logic Circuits - Lab (1 credit, 50 marks)
  {
    id: 'esc03p',
    code: 'ESC03P',
    name: 'Digital Logic Circuits Lab',
    type: 'LAB',
    credits: 1,
    attended: 0,
    total: 0,
    color: 'text-sao-purple',
    border: 'border-sao-purple',
    targetPoints: 9,
    config: {
      maxMarks: 50,
      maxISA: 25,
      maxMSE: 0,
      maxESE: 25,
      mseMode: 'NONE',
      isaRule: 'ALL'
    },
    marks: {
      assignments: [
        { id: 'asg-dlclab-1', title: 'Breadboard Gate Verification', obtained: 24, total: 25 }
      ],
      mse1: '',
      mse2: ''
    },
    maxMarks: 50,
    maxISA: 25,
    maxMSE: 0,
    maxESE: 25,
    aap: {
      faculty: 'Prof. Archana Patil (AP)',
      facultyInitials: 'AP',
      rooms: 'L14A / L14C',
      office: 'Digital Electronics Laboratory',
      batchSplit: 'Batch split between L14A and L14C',
      assessmentNotes: 'Breadboard / IC verification practicals & hardware simulation experiments (25 M ISA). ESE Practical (25 M).'
    }
  },

  // 10. Engineering Physics - Theory (2 credits, 75 marks)
  {
    id: 'bsc10t',
    code: 'BSC10T',
    name: 'Engineering Physics (Theory)',
    type: 'THEORY',
    credits: 2,
    attended: 0,
    total: 0,
    color: 'text-sao-blue',
    border: 'border-sao-blue',
    targetPoints: 9,
    config: {
      maxMarks: 75,
      maxISA: 15,
      maxMSE: 20,
      maxESE: 40,
      mseMode: 'AVERAGE',
      isaRule: 'ALL'
    },
    marks: {
      assignments: [
        { id: 'asg-phy-1', title: 'PBL Milestone 1', obtained: 13, total: 15 }
      ],
      mse1: '',
      mse2: ''
    },
    maxMarks: 75,
    maxISA: 15,
    maxMSE: 20,
    maxESE: 40,
    aap: {
      faculty: 'Prof. NRD / Renu Mann (FES)',
      facultyInitials: 'FES / NRD',
      rooms: 'D304',
      office: 'Basic Science Dept Room 102',
      batchSplit: 'All Batches',
      assessmentNotes: 'Project-Based Learning (PBL), quizzes & Open Book Test (OBT) (15 M ISA). MSE avg (20 M) + ESE (40 M).'
    }
  },

  // 11. Engineering Physics - Lab (1 credit, 50 marks)
  {
    id: 'bsc10p',
    code: 'BSC10P',
    name: 'Engineering Physics Lab',
    type: 'LAB',
    credits: 1,
    attended: 0,
    total: 0,
    color: 'text-sao-blue',
    border: 'border-sao-blue',
    targetPoints: 9,
    config: {
      maxMarks: 50,
      maxISA: 25,
      maxMSE: 0,
      maxESE: 25,
      mseMode: 'NONE',
      isaRule: 'ALL'
    },
    marks: {
      assignments: [
        { id: 'asg-phylab-1', title: 'Laser Diffraction Journal', obtained: 23, total: 25 }
      ],
      mse1: '',
      mse2: ''
    },
    maxMarks: 50,
    maxISA: 25,
    maxMSE: 0,
    maxESE: 25,
    aap: {
      faculty: 'Prof. NRD / Renu Mann (FES)',
      facultyInitials: 'FES / NRD',
      rooms: 'L09A',
      office: 'Optics & Physics Laboratory L09A',
      batchSplit: 'Batch split in L09A',
      assessmentNotes: 'Optics, laser & solid-state practicals, journal submission & viva (25 M ISA). ESE Practical Exam (25 M).'
    }
  }
];

const DEFAULT_WINTER = { pullups: 5, dbWeight: 14, cpSolved: 0, cpRating: 800, cpTries: 1 };

function initializeSubjects() {
  try {
    const raw = localStorage.getItem('yui_subjects');
    if (!raw) return DEFAULT_SUBJECTS;
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed) || parsed.length === 0) return DEFAULT_SUBJECTS;

    const isNewSchema = parsed.some(s => s.id === 'vsec01t' || s.id === 'bsc10t');
    if (isNewSchema) {
      return DEFAULT_SUBJECTS.map(def => {
        const found = parsed.find(p => p.id === def.id);
        if (!found) return def;

        const mergedConfig = { ...def.config, ...(found.config || {}) };
        const mergedMarks = {
          assignments: found.marks?.assignments || def.marks?.assignments || [],
          mse1: found.marks?.mse1 !== undefined ? found.marks.mse1 : (def.marks?.mse1 || ''),
          mse2: found.marks?.mse2 !== undefined ? found.marks.mse2 : (def.marks?.mse2 || '')
        };

        return {
          ...def,
          attended: typeof found.attended === 'number' ? found.attended : def.attended,
          total: typeof found.total === 'number' ? found.total : def.total,
          targetPoints: typeof found.targetPoints === 'number' ? found.targetPoints : (def.targetPoints || 9),
          credits: typeof found.credits === 'number' ? found.credits : def.credits,
          config: mergedConfig,
          marks: mergedMarks,
          maxMarks: mergedConfig.maxMarks,
          maxISA: mergedConfig.maxISA,
          maxMSE: mergedConfig.maxMSE,
          maxESE: mergedConfig.maxESE,
          aap: found.aap || def.aap
        };
      });
    }

    // Migrate from older 6-subject format
    const oldMap = new Map(parsed.map(s => [s.id, s]));
    return DEFAULT_SUBJECTS.map(def => {
      let migratedAttended = 0;
      let migratedTotal = 0;
      if (def.id === 'bsc12' && oldMap.has('bsc12')) {
        migratedAttended = oldMap.get('bsc12').attended || 0;
        migratedTotal = oldMap.get('bsc12').total || 0;
      } else if (def.id === 'bsc10t' && oldMap.has('bsc10')) {
        migratedAttended = oldMap.get('bsc10').attended || 0;
        migratedTotal = oldMap.get('bsc10').total || 0;
      } else if (def.id === 'esc03t' && oldMap.has('esc03')) {
        migratedAttended = oldMap.get('esc03').attended || 0;
        migratedTotal = oldMap.get('esc03').total || 0;
      } else if (def.id === 'esc02t' && oldMap.has('esc02')) {
        migratedAttended = oldMap.get('esc02').attended || 0;
        migratedTotal = oldMap.get('esc02').total || 0;
      } else if (def.id === 'vsec01t' && oldMap.has('vsec01')) {
        migratedAttended = oldMap.get('vsec01').attended || 0;
        migratedTotal = oldMap.get('vsec01').total || 0;
      } else if (def.id === 'aec01t' && oldMap.has('aec01')) {
        migratedAttended = oldMap.get('aec01').attended || 0;
        migratedTotal = oldMap.get('aec01').total || 0;
      }
      return {
        ...def,
        attended: migratedAttended,
        total: migratedTotal
      };
    });
  } catch {
    return DEFAULT_SUBJECTS;
  }
}

export function useYuiStore() {
  const [subjects, setSubjects] = useState(initializeSubjects);
  const [holidays, setHolidays] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('yui_holidays')) || [];
    } catch {
      return [];
    }
  });
  const [quests, setQuests] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('yui_quests')) || [
        { id: 'task-init-1', type: 'MAIN', title: 'MSE 2: Engineering Maths-I', due: '2026-11-28', status: 'ACTIVE' },
        { id: 'task-init-2', type: 'PRACTICAL', title: 'Physics Lab: Optics Journal Submission', due: '2026-12-05', status: 'ACTIVE' }
      ];
    } catch {
      return [];
    }
  });
  const [winterStats, setWinterStats] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('yui_winter')) || DEFAULT_WINTER;
    } catch {
      return DEFAULT_WINTER;
    }
  });
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    try {
      localStorage.setItem('yui_subjects', JSON.stringify(subjects));
      localStorage.setItem('yui_holidays', JSON.stringify(holidays));
      localStorage.setItem('yui_quests', JSON.stringify(quests));
      localStorage.setItem('yui_winter', JSON.stringify(winterStats));
    } catch {
      // Storage quota or disabled
    }
  }, [subjects, holidays, quests, winterStats]);

  const addToast = (msg) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, msg }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  const updateAttendance = (id, attendedChange, totalChange) => {
    setSubjects(prev => prev.map(sub => {
      if (sub.id !== id) return sub;
      const nextAttended = Math.max(0, sub.attended + attendedChange);
      const nextTotal = Math.max(0, sub.total + totalChange);
      return {
        ...sub,
        attended: Math.min(nextAttended, Math.max(nextTotal, nextAttended)),
        total: nextTotal
      };
    }));
    addToast("Database Updated");
  };

  const setDirectAttendance = (id, attended, total) => {
    setSubjects(prev => prev.map(sub => {
      if (sub.id !== id) return sub;
      const att = Math.max(0, Number(attended) || 0);
      const tot = Math.max(0, Number(total) || 0);
      return {
        ...sub,
        attended: Math.min(att, tot),
        total: tot
      };
    }));
    addToast("Record Saved");
  };

  /**
   * Updates a subject's config (maxMarks, maxISA, maxMSE, maxESE, mseMode, isaRule)
   */
  const updateSubjectConfig = (id, configUpdates) => {
    setSubjects(prev => prev.map(sub => {
      if (sub.id !== id) return sub;
      const nextConfig = { ...sub.config, ...configUpdates };
      return {
        ...sub,
        config: nextConfig,
        maxMarks: Number(nextConfig.maxMarks) || sub.maxMarks,
        maxISA: Number(nextConfig.maxISA) || sub.maxISA,
        maxMSE: Number(nextConfig.maxMSE) || sub.maxMSE,
        maxESE: Number(nextConfig.maxESE) || sub.maxESE
      };
    }));
    addToast("Subject Config Updated");
  };

  /**
   * Updates a subject's recorded marks (assignments list, mse1, mse2)
   */
  const updateSubjectMarks = (id, marksUpdates) => {
    setSubjects(prev => prev.map(sub => {
      if (sub.id !== id) return sub;
      return {
        ...sub,
        marks: { ...sub.marks, ...marksUpdates }
      };
    }));
  };

  /**
   * Updates an individual subject's targetPoints (grade pointer from 4 to 10)
   */
  const updateSubjectTarget = (id, targetPoints) => {
    setSubjects(prev => prev.map(sub => {
      if (sub.id !== id) return sub;
      return {
        ...sub,
        targetPoints: Number(targetPoints)
      };
    }));
    addToast("Target Grade Updated");
  };

  /**
   * Sets the targetPoints for ALL subjects at once (Global Preset)
   */
  const setGlobalTargetPreset = (targetPoints) => {
    const pts = Number(targetPoints);
    setSubjects(prev => prev.map(sub => ({
      ...sub,
      targetPoints: pts
    })));
    addToast(`Global Target Set to ${pts.toFixed(1)} SGPA`);
  };

  const exportData = () => {
    const payload = {
      project: 'YUI_SURVIVAL_HUD',
      version: '2.1',
      exportedAt: new Date().toISOString(),
      subjects,
      holidays,
      quests,
      winterStats
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `project-yui-backup-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    addToast("Data Backup Exported");
  };

  const importData = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const parsed = JSON.parse(event.target.result);
        if (parsed.subjects && Array.isArray(parsed.subjects)) {
          setSubjects(parsed.subjects);
        }
        if (parsed.holidays && Array.isArray(parsed.holidays)) {
          setHolidays(parsed.holidays);
        }
        if (parsed.quests && Array.isArray(parsed.quests)) {
          setQuests(parsed.quests);
        }
        if (parsed.winterStats && typeof parsed.winterStats === 'object') {
          setWinterStats(parsed.winterStats);
        }
        addToast("Data Restored Successfully");
      } catch {
        addToast("Import Failed: Corrupt JSON");
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return {
    subjects,
    setSubjects,
    holidays,
    setHolidays,
    quests,
    setQuests,
    winterStats,
    setWinterStats,
    updateAttendance,
    setDirectAttendance,
    updateSubjectConfig,
    updateSubjectMarks,
    updateSubjectTarget,
    setGlobalTargetPreset,
    timetable: VIT_TIMETABLE,
    toasts,
    addToast,
    exportData,
    importData
  };
}

export function calculateAttendanceStatus(attended, total) {
  if (total === 0) {
    return { status: 'No data', classes: 0, safe: true, percent: 0 };
  }
  const currentRatio = attended / total;
  const percent = Math.round(currentRatio * 100);

  if (currentRatio >= 0.75) {
    const safeClasses = Math.floor((attended / 0.75) - total);
    return {
      status: 'Safe to skip',
      classes: safeClasses,
      safe: true,
      percent
    };
  }

  const mustAttendClasses = Math.ceil((0.75 * total - attended) / 0.25);
  return {
    status: 'Must attend next',
    classes: mustAttendClasses,
    safe: false,
    percent
  };
}
