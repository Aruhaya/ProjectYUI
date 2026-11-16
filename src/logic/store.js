import { useState, useEffect } from 'react';

const VIT_TIMETABLE = {
  Monday: [
    { id: 'bsc12', name: 'Engineering Maths-I', prof: 'SCB', room: 'D202', time: '11:15 - 13:15' },
    { id: 'lab_slot_1', name: 'ECOM / EM / DLC Lab', prof: 'MBB / MSM / AP', room: 'M407 / L06B / L14C', time: '13:45 - 15:45' },
    { id: 'bsc12', name: 'Engineering Maths-I', prof: 'SCB', room: 'D105', time: '15:45 - 17:45' }
  ],
  Tuesday: [
    { id: 'lab_slot_2', name: 'PHY / ECOM / EM Lab', prof: 'FES / MBB / MSM', room: 'L09A / M208 / M310A', time: '13:45 - 15:45' },
    { id: 'wimy', name: 'Wellness (MOJO & Yoga)', prof: 'FE3', room: 'VIT-B', time: '15:45 - 16:45' }
  ],
  Wednesday: [
    { id: 'lab_ecom', name: 'ECOM Lab (Batch 3)', prof: 'MBB', room: 'M407', time: '11:15 - 13:15' },
    { id: 'do_1', name: 'DO', isFree: true, time: '12:15 - 13:15' },
    { id: 'esc02', name: 'Engineering Mechanics', prof: 'MSM', room: 'D302', time: '13:45 - 15:45' }
  ],
  Thursday: [
    { id: 'lab_slot_3', name: 'EM / DLC / PHY Lab', prof: 'MSM / AP / FES', room: 'M312B / L14C / L09A', time: '09:00 - 11:00' },
    { id: 'do_2', name: 'DO', isFree: true, time: '10:00 - 11:00' },
    { id: 'aec01', name: 'Effective Comm.', prof: 'MBB', room: 'D304', time: '11:15 - 13:15' },
    { id: 'bsc10', name: 'Engineering Physics', prof: 'FES', room: 'D304', time: '13:45 - 15:45' },
    { id: 'lab_slot_sp', name: 'SP Lab', prof: 'DVP / PCK / MS', room: 'L06A / L06B / L06C', time: '15:45 - 17:45' }
  ],
  Friday: [
    { id: 'lab_slot_4', name: 'DLC / PHY Lab', prof: 'AP / FES', room: 'L14A / L09A', time: '09:00 - 11:00' },
    { id: 'esc03', name: 'Digital Logic Circuit', prof: 'AP', room: 'D304', time: '11:15 - 13:15' },
    { id: 'vsec01', name: 'Structured Prog.', prof: 'FE6', room: 'D202', time: '13:45 - 15:45' },
    { id: 'do_3', name: 'DO', isFree: true, time: '16:45 - 17:45' }
  ],
  Saturday: [], Sunday: []
};

const DEFAULT_SUBJECTS = [
  { id: 'bsc12', code: 'BSC12', name: 'Engineering Mathematics-I', attended: 0, total: 0, color: 'text-sao-peach', border: 'border-sao-peach', maxMarks: 100, maxMSE: 30, maxESE: 50 },
  { id: 'bsc10', code: 'BSC10', name: 'Engineering Physics', attended: 0, total: 0, color: 'text-sao-blue', border: 'border-sao-blue', maxMarks: 75, maxMSE: 20, maxESE: 40 },
  { id: 'esc03', code: 'ESC03', name: 'Digital Logic Circuit', attended: 0, total: 0, color: 'text-sao-purple', border: 'border-sao-purple', maxMarks: 75, maxMSE: 20, maxESE: 40 },
  { id: 'esc02', code: 'ESC02', name: 'Engineering Mechanics', attended: 0, total: 0, color: 'text-sao-mint', border: 'border-sao-mint', maxMarks: 75, maxMSE: 20, maxESE: 40 },
  { id: 'vsec01', code: 'VSEC01', name: 'Structured Programming', attended: 0, total: 0, color: 'text-sao-pink', border: 'border-sao-pink', maxMarks: 75, maxMSE: 20, maxESE: 40 },
  { id: 'aec01', code: 'AEC01', name: 'Effective Comm.', attended: 0, total: 0, color: 'text-sao-blue', border: 'border-sao-blue', maxMarks: 75, maxMSE: 20, maxESE: 40 }
];

const DEFAULT_WINTER = { pullups: 5, dbWeight: 14, cpSolved: 0, cpRating: 800, cpTries: 1 };

export function useYuiStore() {
  const [subjects, setSubjects] = useState(() => JSON.parse(localStorage.getItem('yui_subjects')) || DEFAULT_SUBJECTS);
  const [holidays, setHolidays] = useState(() => JSON.parse(localStorage.getItem('yui_holidays')) || []);
  const [quests, setQuests] = useState(() => JSON.parse(localStorage.getItem('yui_quests')) || [
    { id: 1, type: 'MAIN', title: 'MSE 2: Maths-I', status: 'ACTIVE' }
  ]);
  const [winterStats, setWinterStats] = useState(() => JSON.parse(localStorage.getItem('yui_winter')) || DEFAULT_WINTER);
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    localStorage.setItem('yui_subjects', JSON.stringify(subjects));
    localStorage.setItem('yui_holidays', JSON.stringify(holidays));
    localStorage.setItem('yui_quests', JSON.stringify(quests));
    localStorage.setItem('yui_winter', JSON.stringify(winterStats));
  }, [subjects, holidays, quests, winterStats]);

  const addToast = (msg) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, msg }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 3000);
  };

  const updateAttendance = (id, attendedChange, totalChange) => {
    setSubjects(prev => prev.map(sub => sub.id === id ? { ...sub, attended: Math.max(0, sub.attended + attendedChange), total: Math.max(0, sub.total + totalChange) } : sub));
    addToast(`Database Updated`);
  };

  return { subjects, setSubjects, holidays, setHolidays, quests, setQuests, winterStats, setWinterStats, updateAttendance, timetable: VIT_TIMETABLE, toasts, addToast };
}

export function calculateAttendanceStatus(attended, total) {
  if (total === 0) return { status: 'No data', classes: 0, safe: true };
  const current = attended / total;
  if (current >= 0.75) return { status: `Safe to skip`, classes: Math.floor((attended / 0.75) - total), safe: true };
  return { status: `Must attend next`, classes: Math.ceil((0.75 * total - attended) / 0.25), safe: false };
}