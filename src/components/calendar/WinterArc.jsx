import { useState, useEffect } from 'react';
import { 
  Globe, 
  Flame, 
  Code, 
  Palette, 
  Music, 
  BookOpen, 
  Timer, 
  Coins, 
  Compass, 
  CheckSquare, 
  Settings, 
  ChevronRight, 
  ChevronLeft, 
  Plus, 
  Trash2, 
  Play, 
  Pause, 
  RotateCcw, 
  Copy, 
  Sparkles, 
  Calendar as CalendarIcon,
  ChevronDown
} from 'lucide-react';
import HolidayMatrix from './HolidayMatrix';
import { 
  MODULE_CATEGORIES, 
  LANGUAGES_DATA, 
  STOIC_QUOTES, 
  ART_PROMPTS, 
  MUSIC_SCALES, 
  DEFAULT_SELF_IMPROVEMENT_STATE 
} from './selfImprovementData';

const ICON_MAP = {
  Globe,
  Flame,
  Code,
  Palette,
  Music,
  BookOpen,
  Timer,
  Coins,
  Compass,
  CheckSquare
};

export default function WinterArc({ store }) {
  // Load persistent self-improvement state from localStorage
  const [arcState, setArcState] = useState(() => {
    try {
      const raw = localStorage.getItem('yui_winter_arc_modules');
      if (raw) {
        const parsed = JSON.parse(raw);
        // Deep merge per module to recover missing/corrupted fields from older buggy sessions
        const mergedData = {};
        for (const modId of Object.keys(DEFAULT_SELF_IMPROVEMENT_STATE.data)) {
          mergedData[modId] = {
            ...DEFAULT_SELF_IMPROVEMENT_STATE.data[modId],
            ...(parsed.data?.[modId] || {})
          };
        }
        return {
          activeModuleIds: Array.isArray(parsed.activeModuleIds) && parsed.activeModuleIds.length > 0 
            ? parsed.activeModuleIds.slice(0, 3) 
            : DEFAULT_SELF_IMPROVEMENT_STATE.activeModuleIds,
          configs: { ...DEFAULT_SELF_IMPROVEMENT_STATE.configs, ...(parsed.configs || {}) },
          data: mergedData
        };
      }
    } catch {
      // Fallback
    }
    return DEFAULT_SELF_IMPROVEMENT_STATE;
  });

  const [openConfigId, setOpenConfigId] = useState(null);
  const [showHolidayMatrix, setShowHolidayMatrix] = useState(false);
  const [quizAnswerFeedback, setQuizAnswerFeedback] = useState(null);
  const [newAchievementText, setNewAchievementText] = useState('');
  const [newAchievementTag, setNewAchievementTag] = useState('General');
  const [newMilestoneText, setNewMilestoneText] = useState('');

  // Save to localStorage on change
  useEffect(() => {
    try {
      localStorage.setItem('yui_winter_arc_modules', JSON.stringify(arcState));
    } catch {
      // Storage unavailable
    }
  }, [arcState]);

  // Robust state update helper: ALWAYS spreads current module data to prevent wiping sibling fields
  const updateModuleData = (moduleId, dataUpdater) => {
    setArcState(prev => {
      const currentModData = prev.data?.[moduleId] || {};
      const updatedFields = typeof dataUpdater === 'function' ? dataUpdater(currentModData) : dataUpdater;
      const nextModData = {
        ...currentModData,
        ...updatedFields
      };
      return {
        ...prev,
        data: {
          ...prev.data,
          [moduleId]: nextModData
        }
      };
    });
  };

  // Toggle a specific feature config inside a module
  const toggleFeatureConfig = (moduleId, featureId) => {
    setArcState(prev => {
      const currentConfig = prev.configs[moduleId] || {};
      const updated = {
        ...currentConfig,
        [featureId]: !currentConfig[featureId]
      };
      return {
        ...prev,
        configs: {
          ...prev.configs,
          [moduleId]: updated
        }
      };
    });
    store.addToast(`Config updated for ${moduleId.toUpperCase()}`);
  };

  // Toggle or select which 3 modules are active
  const handleToggleModuleSelection = (moduleId) => {
    setArcState(prev => {
      const current = [...prev.activeModuleIds];
      if (current.includes(moduleId)) {
        if (current.length === 1) {
          store.addToast("Must keep at least 1 module active");
          return prev;
        }
        return { ...prev, activeModuleIds: current.filter(id => id !== moduleId) };
      }
      
      // If we already have 3, replace the 3rd one
      if (current.length >= 3) {
        const next = [current[0], current[1], moduleId];
        store.addToast(`Swapped slot 3 to ${moduleId.toUpperCase()}`);
        return { ...prev, activeModuleIds: next };
      }

      store.addToast(`Activated ${moduleId.toUpperCase()}`);
      return { ...prev, activeModuleIds: [...current, moduleId] };
    });
  };

  // Apply deck presets
  const applyPresetDeck = (presetIds, presetName) => {
    setArcState(prev => ({
      ...prev,
      activeModuleIds: presetIds
    }));
    store.addToast(`${presetName} DECK ACTIVATED`);
  };

  // Timer simulation for Pomodoro, Rest timer, and Gesture timer
  useEffect(() => {
    const interval = setInterval(() => {
      setArcState(prev => {
        let changed = false;
        const nextData = { ...prev.data };

        // 1. Focus Pomodoro Timer
        if (nextData.focus?.isPomoRunning && nextData.focus.pomoSecondsLeft > 0) {
          nextData.focus = {
            ...nextData.focus,
            pomoSecondsLeft: nextData.focus.pomoSecondsLeft - 1
          };
          changed = true;
        } else if (nextData.focus?.isPomoRunning && nextData.focus.pomoSecondsLeft === 0) {
          nextData.focus = {
            ...nextData.focus,
            isPomoRunning: false,
            isRest: !nextData.focus.isRest,
            pomoSecondsLeft: !nextData.focus.isRest ? 5 * 60 : 25 * 60,
            completedSessions: !nextData.focus.isRest ? nextData.focus.completedSessions + 1 : nextData.focus.completedSessions
          };
          changed = true;
        }

        // 2. Workout Rest Timer
        if (nextData.workout?.restSecondsLeft > 0) {
          nextData.workout = {
            ...nextData.workout,
            restSecondsLeft: nextData.workout.restSecondsLeft - 1
          };
          changed = true;
        }

        // 3. Art Gesture Timer
        if (nextData.art?.gestureSecondsLeft > 0) {
          nextData.art = {
            ...nextData.art,
            gestureSecondsLeft: nextData.art.gestureSecondsLeft - 1
          };
          changed = true;
        }

        return changed ? { ...prev, data: nextData } : prev;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Format seconds into MM:SS
  const formatSeconds = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const activeModules = arcState.activeModuleIds
    .map(id => MODULE_CATEGORIES.find(m => m.id === id))
    .filter(Boolean);

  return (
    <div className="space-y-6 animate-fade-in font-mono">
      
      {/* HEADER WITH CATEGORY SELECTION DECK */}
      <div className="sao-panel p-4 sm:p-6 border-t-2 border-sao-peach space-y-4">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 border-b border-sao-border pb-3">
          <div>
            <div className="flex items-center gap-2">
              <Sparkles size={20} className="text-sao-peach" />
              <h2 className="text-xl sm:text-2xl font-bold font-orbitron text-white tracking-wide">
                SELF-IMPROVEMENT DECK
              </h2>
            </div>
            <p className="text-xs text-sao-text/60 mt-0.5">
              10 Tactical Disciplines • Choose 3 Active Modules to Display • 5 Custom Config Toggles Per Module
            </p>
          </div>

          {/* Active Count Badge & Holiday Matrix Toggle */}
          <div className="flex items-center gap-2 flex-wrap">
            <span className="text-xs bg-sao-surface px-3 py-1.5 rounded-lg border border-sao-border text-sao-peach font-bold">
              ACTIVE SLOTS: {arcState.activeModuleIds.length} / 3
            </span>
            <button
              onClick={() => setShowHolidayMatrix(!showHolidayMatrix)}
              className="px-3 py-1.5 rounded-lg bg-sao-surface hover:bg-sao-peach/20 border border-sao-border text-xs flex items-center gap-1.5 transition-colors text-white"
            >
              <CalendarIcon size={14} className="text-sao-purple" />
              <span>30-Day Holiday Matrix</span>
              <ChevronDown size={14} className={`transition-transform duration-200 ${showHolidayMatrix ? 'rotate-180' : ''}`} />
            </button>
          </div>
        </div>

        {/* 10 MODULE CATEGORIES SELECTOR CAROUSEL / GRID */}
        <div>
          <div className="text-[10px] text-sao-text/50 uppercase tracking-widest mb-2 flex justify-between items-center">
            <span>SELECT 3 PROTOCOLS FOR YOUR CURRENT SPRINT:</span>
            <div className="hidden sm:flex gap-1.5 text-[10px]">
              <button 
                onClick={() => applyPresetDeck(['language', 'code', 'reading'], 'SCHOLAR')}
                className="text-sao-blue hover:underline"
              >
                [Scholar Preset]
              </button>
              <span>•</span>
              <button 
                onClick={() => applyPresetDeck(['workout', 'focus', 'mindset'], 'WARRIOR')}
                className="text-sao-peach hover:underline"
              >
                [Warrior Preset]
              </button>
              <span>•</span>
              <button 
                onClick={() => applyPresetDeck(['art', 'music', 'notepad'], 'CREATOR')}
                className="text-sao-pink hover:underline"
              >
                [Creator Preset]
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2">
            {MODULE_CATEGORIES.map((cat) => {
              const Icon = ICON_MAP[cat.icon] || Flame;
              const isSelected = arcState.activeModuleIds.includes(cat.id);
              const slotIndex = arcState.activeModuleIds.indexOf(cat.id);
              
              return (
                <button
                  key={cat.id}
                  onClick={() => handleToggleModuleSelection(cat.id)}
                  className={`p-2 rounded-lg border text-left transition-all flex flex-col justify-between relative ${
                    isSelected
                      ? 'bg-sao-surface border-2 shadow-md'
                      : 'bg-sao-bg/60 border-sao-border opacity-70 hover:opacity-100 hover:border-sao-text/40'
                  }`}
                  style={{
                    borderColor: isSelected ? cat.accent : undefined,
                    boxShadow: isSelected ? `0 0 10px ${cat.accent}30` : undefined
                  }}
                  title={cat.desc}
                >
                  <div className="flex justify-between items-start">
                    <Icon size={16} style={{ color: cat.accent }} />
                    {isSelected && (
                      <span 
                        className="text-[9px] px-1 py-0.2 rounded font-bold"
                        style={{ backgroundColor: `${cat.accent}25`, color: cat.accent }}
                      >
                        S{slotIndex + 1}
                      </span>
                    )}
                  </div>
                  <div className="mt-2">
                    <h4 className="text-[11px] font-bold text-white truncate">{cat.title}</h4>
                    <span className="text-[9px] text-sao-text/50 block truncate">{cat.category}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* EXPANDABLE 30-DAY HOLIDAY OVERRIDE MATRIX */}
        {showHolidayMatrix && (
          <div className="pt-2">
            <HolidayMatrix holidays={store.holidays} setHolidays={store.setHolidays} />
          </div>
        )}
      </div>

      {/* THE 3 ACTIVE CATEGORY CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 2xl:grid-cols-3 gap-5 sm:gap-6">
        {activeModules.map((cat, slotIdx) => {
          const Icon = ICON_MAP[cat.icon] || Flame;
          const config = arcState.configs[cat.id] || {};
          const isConfigOpen = openConfigId === cat.id;

          return (
            <div
              key={cat.id}
              className="sao-panel p-4 sm:p-5 border-t-4 flex flex-col justify-between space-y-4 min-w-0 relative transition-all"
              style={{ borderTopColor: cat.accent }}
            >
              {/* Card Header with Slot Indicator & Config Toggle */}
              <div>
                <div className="flex justify-between items-start border-b border-sao-border/60 pb-2.5">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div 
                      className="w-8 h-8 rounded-lg flex items-center justify-center shrink-0"
                      style={{ backgroundColor: `${cat.accent}20`, color: cat.accent }}
                    >
                      <Icon size={18} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[10px] font-bold px-1.5 py-0.2 rounded font-mono" style={{ backgroundColor: `${cat.accent}20`, color: cat.accent }}>
                          SLOT {slotIdx + 1}
                        </span>
                        <span className="text-[10px] text-sao-text/50">{cat.category}</span>
                      </div>
                      <h3 className="text-sm font-bold text-white font-orbitron truncate mt-0.5">{cat.title}</h3>
                    </div>
                  </div>

                  {/* Config Gear Button */}
                  <button
                    onClick={() => setOpenConfigId(isConfigOpen ? null : cat.id)}
                    className={`p-1.5 rounded-lg border transition-all flex items-center gap-1 text-[11px] shrink-0 ${
                      isConfigOpen
                        ? 'bg-white text-black border-white shadow-sm'
                        : 'bg-sao-surface border-sao-border text-sao-text/60 hover:text-white hover:border-sao-text/50'
                    }`}
                    title="Toggle Module Features Config (5 Available)"
                  >
                    <Settings size={14} className={isConfigOpen ? 'animate-spin' : ''} />
                    <span className="text-[10px] hidden sm:inline">CONFIG</span>
                  </button>
                </div>

                {/* INLINE MODULE CONFIG: 5 FEATURE TOGGLES */}
                {isConfigOpen && (
                  <div className="my-3 p-3 bg-sao-bg/90 rounded-lg border border-sao-border text-xs space-y-2 animate-fade-in">
                    <div className="flex justify-between items-center text-[10px] text-sao-text/60 uppercase border-b border-sao-border pb-1">
                      <span>MODULE FEATURE TOGGLES (5)</span>
                      <span className="text-sao-mint font-bold">LIVE SYNC</span>
                    </div>
                    <div className="space-y-1.5 pt-1">
                      {cat.features.map(f => {
                        const isEnabled = config[f.id] !== false;
                        return (
                          <label key={f.id} className="flex items-center justify-between text-[11px] text-sao-text/80 cursor-pointer hover:text-white">
                            <span className="truncate pr-2">{f.label}</span>
                            <input
                              type="checkbox"
                              checked={isEnabled}
                              onChange={() => toggleFeatureConfig(cat.id, f.id)}
                              className="accent-sao-blue cursor-pointer"
                            />
                          </label>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* =========================================================================
                    MODULE CONTENT RENDERERS
                    ========================================================================= */}

                {/* 1. LANGUAGE MODULE */}
                {cat.id === 'language' && (() => {
                  const langData = arcState.data?.language || {};
                  const currentLangObj = LANGUAGES_DATA.find(l => l.id === langData.activeLang) || LANGUAGES_DATA[0];
                  const totalCards = currentLangObj?.cards?.length || 1;
                  const safeCardIndex = (typeof langData.cardIndex === 'number' && !isNaN(langData.cardIndex))
                    ? Math.abs(langData.cardIndex) % totalCards
                    : 0;
                  const currentCard = currentLangObj?.cards?.[safeCardIndex] || currentLangObj?.cards?.[0] || { front: 'Ready', back: 'Ready', note: '' };

                  return (
                    <div className="space-y-3 mt-3 text-xs">
                      {/* Feature 1: Language Switcher */}
                      {config.langSelector !== false && (
                        <div className="flex justify-between items-center bg-sao-surface/60 p-2 rounded-lg border border-sao-border/50">
                          <span className="text-sao-text/60">Target Dialect:</span>
                          <select
                            value={currentLangObj.id}
                            onChange={(e) => updateModuleData('language', { activeLang: e.target.value, cardIndex: 0, showBack: false })}
                            className="bg-sao-bg border border-sao-border rounded px-2 py-0.5 text-xs text-sao-blue font-bold cursor-pointer max-w-[160px] truncate"
                          >
                            {LANGUAGES_DATA.map(l => (
                              <option key={l.id} value={l.id}>{l.flag} {l.name} ({l.level})</option>
                            ))}
                          </select>
                        </div>
                      )}

                      {/* Feature 2: Flashcard Drill */}
                      {config.flashcardDrill !== false && (
                        <div className="bg-sao-bg p-3 rounded-lg border border-sao-border text-center space-y-2">
                          <div className="flex justify-between text-[10px] text-sao-text/40">
                            <span>CARD {safeCardIndex + 1} OF {totalCards}</span>
                            <span>{currentLangObj.level}</span>
                          </div>
                          
                          <div
                            onClick={() => updateModuleData('language', prev => ({ showBack: !prev.showBack }))}
                            className="p-4 bg-sao-surface/80 rounded border border-sao-border/60 cursor-pointer hover:border-sao-blue transition-colors min-h-[90px] flex flex-col justify-center items-center select-none"
                          >
                            <h4 className="text-xl font-bold text-white mb-1">
                              {langData.showBack ? currentCard.back : currentCard.front}
                            </h4>
                            <span className="text-[10px] text-sao-text/50">
                              {langData.showBack ? currentCard.note : 'Tap to reveal translation'}
                            </span>
                          </div>

                          <div className="flex justify-between gap-2 pt-1">
                            <button
                              onClick={() => updateModuleData('language', prev => ({
                                cardIndex: ((prev.cardIndex ?? 0) > 0 ? (prev.cardIndex ?? 0) - 1 : totalCards - 1) % totalCards,
                                showBack: false
                              }))}
                              className="px-2.5 py-1 bg-sao-surface rounded border border-sao-border text-[10px] text-sao-text/70 hover:text-white flex items-center gap-1"
                            >
                              <ChevronLeft size={12} /> Prev
                            </button>
                            <button
                              onClick={() => updateModuleData('language', prev => ({ showBack: !prev.showBack }))}
                              className="px-3 py-1 bg-sao-blue/20 text-sao-blue border border-sao-blue/40 rounded text-[10px] font-bold"
                            >
                              Flip
                            </button>
                            <button
                              onClick={() => updateModuleData('language', prev => ({
                                cardIndex: ((prev.cardIndex ?? 0) + 1) % totalCards,
                                showBack: false
                              }))}
                              className="px-2.5 py-1 bg-sao-surface rounded border border-sao-border text-[10px] text-sao-text/70 hover:text-white flex items-center gap-1"
                            >
                              Next <ChevronRight size={12} />
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Feature 3: Daily Grammar */}
                      {config.dailyGrammar !== false && (
                        <div className="p-2.5 rounded bg-sao-surface/40 border-l-2 border-sao-blue text-[11px] text-sao-text/80">
                          <strong className="text-sao-blue block text-[10px] mb-0.5">GRAMMAR PROTOCOL:</strong>
                          {currentLangObj.grammar}
                        </div>
                      )}

                      {/* Feature 4: Vocab Mastery */}
                      {config.vocabMastery !== false && (
                        <div className="flex justify-between items-center text-[11px] bg-sao-surface/50 p-2 rounded border border-sao-border/50">
                          <span className="text-sao-text/70">Mastered Sprint:</span>
                          <div className="flex items-center gap-2">
                            <button 
                              onClick={() => updateModuleData('language', prev => ({ masteredCount: Math.max(0, (prev.masteredCount || 0) - 1) }))}
                              className="w-5 h-5 rounded bg-sao-bg border border-sao-border flex items-center justify-center text-xs hover:border-sao-blue"
                            >
                              -
                            </button>
                            <span className="font-bold text-sao-mint">{langData.masteredCount || 0} / {langData.dailyGoal || 20}</span>
                            <button 
                              onClick={() => updateModuleData('language', prev => ({ masteredCount: (prev.masteredCount || 0) + 1 }))}
                              className="w-5 h-5 rounded bg-sao-bg border border-sao-border flex items-center justify-center text-xs hover:border-sao-blue"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Feature 5: Quick Quiz */}
                      {config.quickQuiz !== false && (
                        <div className="bg-sao-surface/40 p-2.5 rounded border border-sao-border/60 space-y-1.5">
                          <span className="text-[10px] text-sao-peach font-bold block">KNOWLEDGE CHECK:</span>
                          <p className="text-[11px] text-white">{currentLangObj.quiz.question}</p>
                          <div className="grid grid-cols-2 gap-1.5 pt-1">
                            {currentLangObj.quiz.options.map((opt, i) => (
                              <button
                                key={i}
                                onClick={() => {
                                  const isCorrect = i === currentLangObj.quiz.correct;
                                  setQuizAnswerFeedback(isCorrect ? 'CORRECT! +10 XP' : 'INCORRECT. TRY AGAIN');
                                  if (isCorrect) store.addToast("Quiz Passed: +10 XP");
                                }}
                                className="px-2 py-1 text-[10px] bg-sao-bg border border-sao-border rounded hover:border-sao-blue text-left truncate"
                              >
                                {opt}
                              </button>
                            ))}
                          </div>
                          {quizAnswerFeedback && (
                            <span className={`text-[10px] block text-center font-bold mt-1 ${quizAnswerFeedback.startsWith('CORRECT') ? 'text-sao-mint' : 'text-red-400'}`}>
                              {quizAnswerFeedback}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* 2. WORKOUT MODULE */}
                {cat.id === 'workout' && (() => {
                  const woData = arcState.data?.workout || {};
                  const currentEx = woData.activeExercise || 'Pull-ups';
                  const defaultExData = { reps: 8, sets: 4, weight: 14, pr: 16 };
                  const exInfo = woData.exercisesData?.[currentEx] || defaultExData;
                  const totalVolume = (exInfo.sets || 4) * (exInfo.reps || 8) * (exInfo.weight || 1);
                  const exercisesKeys = Object.keys(woData.exercisesData || {});
                  const availableExercises = exercisesKeys.length > 0 
                    ? exercisesKeys 
                    : ['Pull-ups', 'Dumbbell Curls', 'Push-ups', 'Barbell Squats', 'Bench Press'];

                  return (
                    <div className="space-y-3 mt-3 text-xs">
                      {/* Feature 1: Exercise Selector */}
                      {config.exerciseSelector !== false && (
                        <div className="flex justify-between items-center bg-sao-surface/60 p-2 rounded-lg border border-sao-border/50">
                          <span className="text-sao-text/60">Exercise Target:</span>
                          <select
                            value={currentEx}
                            onChange={(e) => updateModuleData('workout', { activeExercise: e.target.value })}
                            className="bg-sao-bg border border-sao-border rounded px-2 py-0.5 text-xs text-sao-peach font-bold cursor-pointer max-w-[150px] truncate"
                          >
                            {availableExercises.map(k => (
                              <option key={k} value={k}>{k}</option>
                            ))}
                          </select>
                        </div>
                      )}

                      {/* Feature 2: Reps & Sets Tracker */}
                      {config.repSetTracker !== false && (
                        <div className="grid grid-cols-2 gap-2 bg-sao-bg p-2.5 rounded-lg border border-sao-border">
                          <div className="space-y-1">
                            <span className="text-[10px] text-sao-text/60">Sets Completed:</span>
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => updateModuleData('workout', prev => ({
                                  exercisesData: {
                                    ...prev.exercisesData,
                                    [currentEx]: { ...exInfo, sets: Math.max(1, exInfo.sets - 1) }
                                  }
                                }))}
                                className="w-6 h-6 bg-sao-surface border border-sao-border rounded flex items-center justify-center font-bold"
                              >
                                -
                              </button>
                              <span className="font-bold text-white text-sm w-6 text-center">{exInfo.sets}</span>
                              <button
                                onClick={() => updateModuleData('workout', prev => ({
                                  exercisesData: {
                                    ...prev.exercisesData,
                                    [currentEx]: { ...exInfo, sets: exInfo.sets + 1 }
                                  }
                                }))}
                                className="w-6 h-6 bg-sao-surface border border-sao-border rounded flex items-center justify-center font-bold"
                              >
                                +
                              </button>
                            </div>
                          </div>

                          <div className="space-y-1">
                            <span className="text-[10px] text-sao-text/60">Target Reps:</span>
                            <div className="flex items-center gap-1.5">
                              <button
                                onClick={() => updateModuleData('workout', prev => ({
                                  exercisesData: {
                                    ...prev.exercisesData,
                                    [currentEx]: { ...exInfo, reps: Math.max(1, exInfo.reps - 1) }
                                  }
                                }))}
                                className="w-6 h-6 bg-sao-surface border border-sao-border rounded flex items-center justify-center font-bold"
                              >
                                -
                              </button>
                              <span className="font-bold text-white text-sm w-6 text-center">{exInfo.reps}</span>
                              <button
                                onClick={() => updateModuleData('workout', prev => ({
                                  exercisesData: {
                                    ...prev.exercisesData,
                                    [currentEx]: { ...exInfo, reps: exInfo.reps + 1 }
                                  }
                                }))}
                                className="w-6 h-6 bg-sao-surface border border-sao-border rounded flex items-center justify-center font-bold"
                              >
                                +
                              </button>
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Feature 3: PR Weight Load Tracker */}
                      {config.prWeightTracker !== false && (
                        <div className="bg-sao-surface/50 p-2.5 rounded-lg border border-sao-border/60 space-y-1.5">
                          <div className="flex justify-between items-center text-[11px]">
                            <span className="text-sao-text/60">Weight / Load (KG):</span>
                            <input
                              type="number"
                              value={exInfo.weight}
                              onChange={(e) => updateModuleData('workout', prev => ({
                                exercisesData: {
                                  ...prev.exercisesData,
                                  [currentEx]: { ...exInfo, weight: Number(e.target.value) }
                                }
                              }))}
                              className="w-16 bg-sao-bg border border-sao-border rounded px-1.5 py-0.5 text-center text-sao-peach font-bold"
                            />
                          </div>
                          <div className="flex justify-between text-[10px] text-sao-text/50">
                            <span>Personal Record (PR):</span>
                            <span className="text-sao-peach font-bold">{exInfo.pr} KG</span>
                          </div>
                        </div>
                      )}

                      {/* Feature 4: Volume Calculator */}
                      {config.volumeCalculator !== false && (
                        <div className="flex justify-between items-center bg-sao-peach/10 border border-sao-peach/30 p-2 rounded text-[11px]">
                          <span className="text-sao-peach font-bold">Estimated Session Tonnage:</span>
                          <span className="font-bold text-white">{totalVolume} KG / REPS</span>
                        </div>
                      )}

                      {/* Feature 5: Rest Interval Timer */}
                      {config.restTimer !== false && (
                        <div className="bg-sao-bg p-2 rounded border border-sao-border flex justify-between items-center">
                          <div className="flex items-center gap-1.5 text-[11px]">
                            <Timer size={13} className="text-sao-peach" />
                            <span>Rest Timer:</span>
                            <span className="font-bold text-sao-peach">
                              {woData.restSecondsLeft > 0 ? `${woData.restSecondsLeft}s` : 'READY'}
                            </span>
                          </div>
                          <div className="flex gap-1">
                            <button
                              onClick={() => updateModuleData('workout', { restSecondsLeft: 60 })}
                              className="px-2 py-0.5 bg-sao-surface rounded text-[10px] border border-sao-border hover:border-sao-peach"
                            >
                              60s
                            </button>
                            <button
                              onClick={() => updateModuleData('workout', { restSecondsLeft: 90 })}
                              className="px-2 py-0.5 bg-sao-surface rounded text-[10px] border border-sao-border hover:border-sao-peach"
                            >
                              90s
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* 3. CODE MODULE */}
                {cat.id === 'code' && (() => {
                  const codeData = arcState.data.code || {};
                  const totalSolved = (codeData.solvedEasy || 0) + (codeData.solvedMedium || 0) + (codeData.solvedHard || 0);

                  return (
                    <div className="space-y-3 mt-3 text-xs">
                      {/* Feature 1: Platform Hub */}
                      {config.platformSelector !== false && (
                        <div className="flex justify-between items-center bg-sao-surface/60 p-2 rounded-lg border border-sao-border/50">
                          <span className="text-sao-text/60">Active Platform:</span>
                          <select
                            value={codeData.activePlatform || 'LeetCode'}
                            onChange={(e) => updateModuleData('code', { activePlatform: e.target.value })}
                            className="bg-sao-bg border border-sao-border rounded px-2 py-0.5 text-xs text-sao-mint font-bold cursor-pointer"
                          >
                            {['LeetCode', 'GitHub', 'Codeforces', 'HackerRank'].map(p => (
                              <option key={p} value={p}>{p}</option>
                            ))}
                          </select>
                        </div>
                      )}

                      {/* Feature 2: Problem Difficulty Counter */}
                      {config.problemCounter !== false && (
                        <div className="bg-sao-bg p-2.5 rounded-lg border border-sao-border space-y-1.5">
                          <div className="flex justify-between text-[11px]">
                            <span className="text-sao-text/70">Total Solved:</span>
                            <span className="text-sao-mint font-bold">{totalSolved} Problems</span>
                          </div>
                          <div className="grid grid-cols-3 gap-1.5 pt-1 text-center">
                            <div className="bg-sao-surface p-1 rounded border border-sao-border/50">
                              <span className="text-[9px] text-emerald-400 block font-bold">EASY</span>
                              <input
                                type="number"
                                value={codeData.solvedEasy || 0}
                                onChange={(e) => updateModuleData('code', { solvedEasy: Number(e.target.value) })}
                                className="w-full bg-transparent text-center font-bold text-white text-xs"
                              />
                            </div>
                            <div className="bg-sao-surface p-1 rounded border border-sao-border/50">
                              <span className="text-[9px] text-amber-400 block font-bold">MEDIUM</span>
                              <input
                                type="number"
                                value={codeData.solvedMedium || 0}
                                onChange={(e) => updateModuleData('code', { solvedMedium: Number(e.target.value) })}
                                className="w-full bg-transparent text-center font-bold text-white text-xs"
                              />
                            </div>
                            <div className="bg-sao-surface p-1 rounded border border-sao-border/50">
                              <span className="text-[9px] text-red-400 block font-bold">HARD</span>
                              <input
                                type="number"
                                value={codeData.solvedHard || 0}
                                onChange={(e) => updateModuleData('code', { solvedHard: Number(e.target.value) })}
                                className="w-full bg-transparent text-center font-bold text-white text-xs"
                              />
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Feature 3: Interactive 30-Day Contribution Grid */}
                      {config.commitGrid !== false && (
                        <div className="bg-sao-surface/40 p-2.5 rounded-lg border border-sao-border/50 space-y-1.5">
                          <div className="flex justify-between text-[10px]">
                            <span className="text-sao-text/60">30-DAY COMMIT STREAK:</span>
                            <span className="text-sao-mint font-bold">
                              {(codeData.commits || []).filter(Boolean).length} / 30 ACTIVE
                            </span>
                          </div>
                          <div className="grid grid-cols-10 gap-1 pt-1">
                            {(codeData.commits || Array(30).fill(0)).map((val, idx) => (
                              <button
                                key={idx}
                                onClick={() => {
                                  const nextCommits = [...(codeData.commits || Array(30).fill(0))];
                                  nextCommits[idx] = nextCommits[idx] ? 0 : 1;
                                  updateModuleData('code', { commits: nextCommits });
                                }}
                                title={`Day ${idx + 1}: Click to toggle commit record`}
                                className={`h-3 rounded-sm transition-all ${
                                  val ? 'bg-sao-mint shadow-[0_0_6px_#86efac]' : 'bg-sao-bg border border-sao-border/60 hover:border-sao-mint'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Feature 4: Contest Rating */}
                      {config.ratingTracker !== false && (
                        <div className="flex justify-between items-center text-[11px] bg-sao-surface/50 p-2 rounded border border-sao-border/50">
                          <span className="text-sao-text/60">Contest Rating:</span>
                          <div className="flex items-center gap-1.5">
                            <input
                              type="number"
                              value={codeData.rating || 1450}
                              onChange={(e) => updateModuleData('code', { rating: Number(e.target.value) })}
                              className="w-16 bg-sao-bg border border-sao-border rounded px-1.5 py-0.5 text-center text-sao-purple font-bold"
                            />
                            <span className="text-sao-text/40 text-[10px]">/ {codeData.targetRating || 1600}</span>
                          </div>
                        </div>
                      )}

                      {/* Feature 5: Daily Algorithmic Prompt */}
                      {config.algoPrompt !== false && (
                        <div className="p-2 rounded bg-sao-mint/10 border-l-2 border-sao-mint text-[11px] text-sao-text/80">
                          <strong className="text-sao-mint block text-[10px]">DAILY FOCUS ALGORITHM:</strong>
                          Dynamic Programming • Longest Common Subsequence pattern drill.
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* 4. ART MODULE */}
                {cat.id === 'art' && (() => {
                  const artData = arcState.data?.art || {};
                  const safePromptIdx = (typeof artData.currentPromptIdx === 'number' && !isNaN(artData.currentPromptIdx))
                    ? Math.abs(artData.currentPromptIdx) % ART_PROMPTS.length
                    : 0;
                  const currentPrompt = ART_PROMPTS[safePromptIdx] || ART_PROMPTS[0];

                  return (
                    <div className="space-y-3 mt-3 text-xs">
                      {/* Feature 1: Daily Sketch Prompt */}
                      {config.dailyPrompt !== false && (
                        <div className="p-2.5 rounded bg-sao-bg border border-sao-border space-y-1">
                          <div className="flex justify-between text-[10px] text-pink-400 font-bold">
                            <span>CREATIVE PROMPT:</span>
                            <button
                              onClick={() => updateModuleData('art', prev => ({ currentPromptIdx: ((prev.currentPromptIdx ?? 0) + 1) % ART_PROMPTS.length }))}
                              className="hover:underline text-[9px]"
                            >
                              [Reroll]
                            </button>
                          </div>
                          <p className="text-[11px] text-white leading-relaxed">{currentPrompt}</p>
                        </div>
                      )}

                      {/* Feature 2: Gesture Timer */}
                      {config.gestureTimer !== false && (
                        <div className="flex justify-between items-center bg-sao-surface/60 p-2 rounded-lg border border-sao-border/50 text-[11px]">
                          <span>Gesture Drawing Timer:</span>
                          <div className="flex items-center gap-1.5">
                            <span className="font-bold text-pink-400">
                              {artData.gestureSecondsLeft > 0 ? formatSeconds(artData.gestureSecondsLeft) : '2:00'}
                            </span>
                            <button
                              onClick={() => updateModuleData('art', { gestureSecondsLeft: artData.gestureSecondsLeft > 0 ? 0 : 120 })}
                              className="px-2 py-0.5 bg-sao-bg border border-sao-border rounded text-[10px] hover:border-pink-400"
                            >
                              {artData.gestureSecondsLeft > 0 ? 'Reset' : 'Start'}
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Feature 3: Palette Generator */}
                      {config.paletteStudio !== false && (
                        <div className="bg-sao-surface/40 p-2.5 rounded-lg border border-sao-border/50 space-y-1.5">
                          <div className="flex justify-between text-[10px]">
                            <span className="text-sao-text/60">COLOR STUDY PALETTE:</span>
                            <button
                              onClick={() => {
                                const palettes = [
                                  ['#93c5fd', '#86efac', '#fdba74', '#f472b6', '#c084fc'],
                                  ['#fcee0a', '#00f0ff', '#ff003c', '#12141f', '#ffffff'],
                                  ['#e60012', '#ffffff', '#141419', '#ffdd00', '#555555']
                                ];
                                const next = palettes[Math.floor(Math.random() * palettes.length)];
                                updateModuleData('art', { colorPalette: next });
                              }}
                              className="text-pink-400 hover:underline text-[9px]"
                            >
                              [New Palette]
                            </button>
                          </div>
                          <div className="flex h-5 rounded overflow-hidden border border-sao-border">
                            {(artData.colorPalette || ['#93c5fd', '#86efac', '#fdba74', '#f472b6', '#c084fc']).map((c, i) => (
                              <div key={i} className="flex-1" style={{ backgroundColor: c }} title={c} />
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Feature 4: Art Studies Tracker */}
                      {config.studyTracker !== false && (
                        <div className="flex justify-between items-center text-[11px] bg-sao-surface/50 p-2 rounded border border-sao-border/50">
                          <span className="text-sao-text/60">Studies Completed:</span>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-white">{artData.studiesCompleted || 18} studies</span>
                            <button 
                              onClick={() => updateModuleData('art', prev => ({ studiesCompleted: (prev.studiesCompleted || 0) + 1 }))}
                              className="w-5 h-5 bg-sao-bg border border-sao-border rounded flex items-center justify-center font-bold hover:border-pink-400"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Feature 5: Portfolio Piece Progress */}
                      {config.projectProgress !== false && (
                        <div className="bg-sao-bg p-2.5 rounded-lg border border-sao-border space-y-1.5">
                          <div className="flex justify-between text-[11px]">
                            <span className="text-white truncate font-bold">{artData.projectName || 'Canvas Masterpiece'}</span>
                            <span className="text-pink-400 font-bold">{artData.projectProgress || 65}%</span>
                          </div>
                          <input
                            type="range"
                            min="0"
                            max="100"
                            value={artData.projectProgress || 65}
                            onChange={(e) => updateModuleData('art', { projectProgress: Number(e.target.value) })}
                            className="w-full accent-pink-400 cursor-pointer h-1.5"
                          />
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* 5. MUSIC MODULE */}
                {cat.id === 'music' && (() => {
                  const musicData = arcState.data?.music || {};
                  const safeScaleIdx = (typeof musicData.scaleIdx === 'number' && !isNaN(musicData.scaleIdx))
                    ? Math.abs(musicData.scaleIdx) % MUSIC_SCALES.length
                    : 0;
                  const activeScale = MUSIC_SCALES[safeScaleIdx] || MUSIC_SCALES[0];

                  return (
                    <div className="space-y-3 mt-3 text-xs">
                      {/* Feature 1: Interactive Metronome */}
                      {config.metronome !== false && (
                        <div className="bg-sao-bg p-2.5 rounded-lg border border-sao-border space-y-2">
                          <div className="flex justify-between items-center">
                            <span className="text-[10px] text-purple-400 font-bold">TACTICAL METRONOME:</span>
                            <span className="font-bold text-white text-sm">{musicData.bpm || 110} BPM</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <input
                              type="range"
                              min="40"
                              max="200"
                              value={musicData.bpm || 110}
                              onChange={(e) => updateModuleData('music', { bpm: Number(e.target.value) })}
                              className="w-full accent-purple-400 cursor-pointer"
                            />
                            <button
                              onClick={() => {
                                updateModuleData('music', prev => ({ isPlaying: !prev.isPlaying }));
                                store.addToast(musicData.isPlaying ? 'Metronome Stopped' : `Metronome Active: ${musicData.bpm || 110} BPM`);
                              }}
                              className={`p-1.5 rounded border text-xs font-bold shrink-0 ${
                                musicData.isPlaying 
                                  ? 'bg-purple-500 text-white border-purple-400 shadow-[0_0_8px_#c084fc]' 
                                  : 'bg-sao-surface border-sao-border hover:border-purple-400'
                              }`}
                            >
                              {musicData.isPlaying ? <Pause size={12} /> : <Play size={12} />}
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Feature 2: Instrument Selector */}
                      {config.instrumentSelector !== false && (
                        <div className="flex justify-between items-center bg-sao-surface/60 p-2 rounded border border-sao-border/50 text-[11px]">
                          <span className="text-sao-text/60">Instrument Profile:</span>
                          <select
                            value={musicData.instrument || 'Guitar'}
                            onChange={(e) => updateModuleData('music', { instrument: e.target.value })}
                            className="bg-sao-bg border border-sao-border rounded px-2 py-0.5 text-xs text-purple-400 font-bold cursor-pointer max-w-[140px] truncate"
                          >
                            {['Guitar', 'Piano', 'Bass', 'Synth / DAW', 'Drums'].map(inst => (
                              <option key={inst} value={inst}>{inst}</option>
                            ))}
                          </select>
                        </div>
                      )}

                      {/* Feature 3: Daily Scale & Arpeggio */}
                      {config.dailyScale !== false && (
                        <div className="p-2.5 rounded bg-sao-surface/40 border-l-2 border-purple-400 text-[11px] space-y-1">
                          <div className="flex justify-between">
                            <strong className="text-purple-400 text-[10px]">{activeScale.name}</strong>
                            <button
                              onClick={() => updateModuleData('music', prev => ({ scaleIdx: ((prev.scaleIdx ?? 0) + 1) % MUSIC_SCALES.length }))}
                              className="text-[9px] hover:underline text-sao-text/60"
                            >
                              [Next Scale]
                            </button>
                          </div>
                          <p className="text-white font-mono">{activeScale.notes}</p>
                          <span className="text-[10px] text-sao-text/50 block">Focus: {activeScale.mood}</span>
                        </div>
                      )}

                      {/* Feature 4: Practice Minutes */}
                      {config.practiceMinutes !== false && (
                        <div className="flex justify-between items-center text-[11px] bg-sao-surface/50 p-2 rounded border border-sao-border/50">
                          <span className="text-sao-text/60">Practice Today:</span>
                          <div className="flex items-center gap-1.5 font-bold">
                            <button
                              onClick={() => updateModuleData('music', prev => ({ practiceMinutes: Math.max(0, (prev.practiceMinutes || 0) - 5) }))}
                              className="w-5 h-5 bg-sao-bg border border-sao-border rounded flex items-center justify-center text-xs"
                            >
                              -
                            </button>
                            <span className="text-purple-400">{musicData.practiceMinutes || 35} / {musicData.targetMinutes || 45} min</span>
                            <button
                              onClick={() => updateModuleData('music', prev => ({ practiceMinutes: (prev.practiceMinutes || 0) + 5 }))}
                              className="w-5 h-5 bg-sao-bg border border-sao-border rounded flex items-center justify-center text-xs"
                            >
                              +
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Feature 5: Repertoire Checklist */}
                      {config.repertoireQueue !== false && (
                        <div className="space-y-1.5 pt-1">
                          <span className="text-[10px] text-sao-text/50 block uppercase">REPERTOIRE QUEUE:</span>
                          {(musicData.pieces || []).map((p, idx) => (
                            <label key={p.id} className="flex items-center justify-between p-1.5 bg-sao-bg rounded border border-sao-border/50 text-[11px] cursor-pointer">
                              <span className={p.done ? 'line-through text-sao-text/40' : 'text-white'}>{p.title}</span>
                              <input
                                type="checkbox"
                                checked={p.done}
                                onChange={() => {
                                  const nextPieces = [...(musicData.pieces || [])];
                                  nextPieces[idx].done = !nextPieces[idx].done;
                                  updateModuleData('music', { pieces: nextPieces });
                                }}
                                className="accent-purple-400"
                              />
                            </label>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* 6. READING MODULE */}
                {cat.id === 'reading' && (() => {
                  const rData = arcState.data.reading || {};
                  const percent = rData.totalPages ? Math.min(100, Math.round((rData.currentPage / rData.totalPages) * 100)) : 0;

                  return (
                    <div className="space-y-3 mt-3 text-xs">
                      {/* Feature 1: Book Selector */}
                      {config.bookSelector !== false && (
                        <div className="bg-sao-surface/60 p-2.5 rounded-lg border border-sao-border/50 space-y-1">
                          <input
                            type="text"
                            value={rData.title || ''}
                            onChange={(e) => updateModuleData('reading', { title: e.target.value })}
                            placeholder="Book Title..."
                            className="w-full bg-sao-bg border border-sao-border rounded px-2 py-1 text-xs text-white font-bold"
                          />
                          <input
                            type="text"
                            value={rData.author || ''}
                            onChange={(e) => updateModuleData('reading', { author: e.target.value })}
                            placeholder="Author Name..."
                            className="w-full bg-transparent text-[10px] text-sao-text/60 px-1"
                          />
                        </div>
                      )}

                      {/* Feature 2: Page Progress Bar */}
                      {config.pageProgress !== false && (
                        <div className="bg-sao-bg p-2.5 rounded-lg border border-sao-border space-y-1.5">
                          <div className="flex justify-between text-[11px]">
                            <span className="text-sao-text/60">Pages:</span>
                            <div className="flex items-center gap-1 font-bold">
                              <input
                                type="number"
                                value={rData.currentPage || 0}
                                onChange={(e) => updateModuleData('reading', { currentPage: Number(e.target.value) })}
                                className="w-12 bg-sao-surface border border-sao-border rounded text-center text-sky-400 py-0.5"
                              />
                              <span className="text-sao-text/40">/ {rData.totalPages || 300}</span>
                              <span className="text-sky-400 ml-1">({percent}%)</span>
                            </div>
                          </div>
                          <div className="w-full h-1.5 bg-sao-surface rounded-full overflow-hidden">
                            <div className="h-full bg-sky-400 transition-all duration-300" style={{ width: `${percent}%` }} />
                          </div>
                        </div>
                      )}

                      {/* Feature 3: Reading Speed */}
                      {config.readingSpeed !== false && (
                        <div className="flex justify-between items-center text-[11px] bg-sao-surface/50 p-2 rounded border border-sao-border/50">
                          <span className="text-sao-text/60">Reading Pace:</span>
                          <span className="font-bold text-sky-400">{rData.wpm || 230} Words / Min</span>
                        </div>
                      )}

                      {/* Feature 4: Key Quotes */}
                      {config.keyQuotes !== false && (
                        <div className="p-2.5 rounded bg-sky-400/10 border-l-2 border-sky-400 text-[11px] text-sao-text/90 italic">
                          "{rData.quote || 'You do not rise to the level of your goals. You fall to the level of your systems.'}"
                        </div>
                      )}

                      {/* Feature 5: Annual Goal */}
                      {config.annualGoal !== false && (
                        <div className="flex justify-between items-center text-[11px] bg-sao-surface/50 p-2 rounded border border-sao-border/50">
                          <span className="text-sao-text/60">2026 Reading Milestone:</span>
                          <span className="font-bold text-white">{rData.annualRead || 6} / {rData.annualTarget || 12} Books</span>
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* 7. FOCUS / POMODORO MODULE */}
                {cat.id === 'focus' && (() => {
                  const fData = arcState.data.focus || {};

                  return (
                    <div className="space-y-3 mt-3 text-xs">
                      {/* Feature 1: Pomodoro Timer */}
                      {config.pomoTimer !== false && (
                        <div className="bg-sao-bg p-3 rounded-lg border border-sao-border text-center space-y-2">
                          <span className="text-[10px] text-yellow-400 font-bold block">
                            {fData.isRest ? 'REST PROTOCOL' : 'TACTICAL DEEP WORK'}
                          </span>
                          <h3 className="text-3xl font-bold font-orbitron text-white tracking-widest">
                            {formatSeconds(fData.pomoSecondsLeft || 1500)}
                          </h3>
                          <div className="flex justify-center gap-2 pt-1">
                            <button
                              onClick={() => updateModuleData('focus', prev => ({ isPomoRunning: !prev.isPomoRunning }))}
                              className={`px-3 py-1 rounded text-xs font-bold flex items-center gap-1 ${
                                fData.isPomoRunning ? 'bg-amber-500 text-black' : 'bg-yellow-400 text-black'
                              }`}
                            >
                              {fData.isPomoRunning ? <Pause size={12} /> : <Play size={12} />}
                              {fData.isPomoRunning ? 'Pause' : 'Start Focus'}
                            </button>
                            <button
                              onClick={() => updateModuleData('focus', { pomoSecondsLeft: 25 * 60, isPomoRunning: false, isRest: false })}
                              className="px-2.5 py-1 bg-sao-surface border border-sao-border rounded text-xs hover:text-white"
                            >
                              <RotateCcw size={12} />
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Feature 2: Completed Sessions */}
                      {config.sessionCounter !== false && (
                        <div className="flex justify-between items-center text-[11px] bg-sao-surface/50 p-2 rounded border border-sao-border/50">
                          <span className="text-sao-text/60">Flow Sessions Today:</span>
                          <span className="font-bold text-yellow-400">{fData.completedSessions || 3} / {fData.targetSessions || 6} Blocks</span>
                        </div>
                      )}

                      {/* Feature 3: Distraction Logger */}
                      {config.distractionLog !== false && (
                        <div className="flex justify-between items-center text-[11px] bg-sao-surface/50 p-2 rounded border border-sao-border/50">
                          <span className="text-sao-text/60">Distractions Deflected:</span>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-red-400">{fData.distractionsCount || 2}</span>
                            <button
                              onClick={() => updateModuleData('focus', prev => ({ distractionsCount: (prev.distractionsCount || 0) + 1 }))}
                              className="px-1.5 py-0.5 bg-sao-bg border border-sao-border rounded text-[10px] hover:border-yellow-400"
                            >
                              + Log
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Feature 4: Ambient Noise */}
                      {config.ambientPreset !== false && (
                        <div className="flex justify-between items-center bg-sao-surface/60 p-2 rounded border border-sao-border/50 text-[11px]">
                          <span className="text-sao-text/60">Ambient Frequency:</span>
                          <select
                            value={fData.ambientPreset || 'Cyber Rain'}
                            onChange={(e) => updateModuleData('focus', { ambientPreset: e.target.value })}
                            className="bg-sao-bg border border-sao-border rounded px-1.5 py-0.5 text-xs text-yellow-400 font-bold cursor-pointer"
                          >
                            {['Cyber Rain', 'Binaural 40Hz', 'Deep Space', 'Lo-Fi Terminal'].map(a => (
                              <option key={a} value={a}>{a}</option>
                            ))}
                          </select>
                        </div>
                      )}

                      {/* Feature 5: Daily Hours Goal */}
                      {config.dailyHoursGoal !== false && (
                        <div className="bg-sao-surface/40 p-2 rounded border border-sao-border/50 space-y-1">
                          <div className="flex justify-between text-[11px]">
                            <span className="text-sao-text/60">Focus Time Logged:</span>
                            <span className="font-bold text-white">{fData.dailyHours || 2.8}h / {fData.targetHours || 5.0}h</span>
                          </div>
                          <div className="w-full h-1.5 bg-sao-bg rounded-full overflow-hidden">
                            <div className="h-full bg-yellow-400" style={{ width: `${Math.min(100, ((fData.dailyHours || 2.8) / (fData.targetHours || 5.0)) * 100)}%` }} />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* 8. FINANCE MODULE */}
                {cat.id === 'finance' && (() => {
                  const finData = arcState.data.finance || {};
                  const budgetLeft = Math.max(0, (finData.dailyBudget || 400) - (finData.todaySpent || 120));

                  return (
                    <div className="space-y-3 mt-3 text-xs">
                      {/* Feature 1: Daily Expense Logger */}
                      {config.dailyExpense !== false && (
                        <div className="bg-sao-bg p-2.5 rounded-lg border border-sao-border space-y-1.5">
                          <div className="flex justify-between text-[11px]">
                            <span className="text-sao-text/60">Spent Today:</span>
                            <span className="font-bold text-teal-400">₹{finData.todaySpent || 120}</span>
                          </div>
                          <div className="flex gap-1.5">
                            <button
                              onClick={() => updateModuleData('finance', prev => ({ todaySpent: (prev.todaySpent || 0) + 50 }))}
                              className="flex-1 py-1 bg-sao-surface rounded border border-sao-border text-[10px] hover:border-teal-400"
                            >
                              + ₹50
                            </button>
                            <button
                              onClick={() => updateModuleData('finance', prev => ({ todaySpent: (prev.todaySpent || 0) + 100 }))}
                              className="flex-1 py-1 bg-sao-surface rounded border border-sao-border text-[10px] hover:border-teal-400"
                            >
                              + ₹100
                            </button>
                            <button
                              onClick={() => updateModuleData('finance', { todaySpent: 0 })}
                              className="px-2 py-1 bg-sao-surface rounded border border-sao-border text-[10px] hover:text-white"
                              title="Reset Today's Spend"
                            >
                              Reset
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Feature 2: Budget Remaining Burn Rate */}
                      {config.budgetRemaining !== false && (
                        <div className="bg-sao-surface/50 p-2.5 rounded border border-sao-border/50 space-y-1">
                          <div className="flex justify-between text-[11px]">
                            <span className="text-sao-text/60">Daily Budget Left:</span>
                            <span className={`font-bold ${budgetLeft > 100 ? 'text-teal-400' : 'text-red-400'}`}>
                              ₹{budgetLeft} / ₹{finData.dailyBudget || 400}
                            </span>
                          </div>
                          <div className="w-full h-1.5 bg-sao-bg rounded-full overflow-hidden">
                            <div className="h-full bg-teal-400" style={{ width: `${Math.min(100, (budgetLeft / (finData.dailyBudget || 400)) * 100)}%` }} />
                          </div>
                        </div>
                      )}

                      {/* Feature 3: Savings Goal */}
                      {config.savingsGoal !== false && (
                        <div className="bg-sao-surface/50 p-2.5 rounded border border-sao-border/50 space-y-1">
                          <div className="flex justify-between text-[11px]">
                            <span className="text-sao-text/60">Emergency / Savings Stash:</span>
                            <span className="font-bold text-white">₹{finData.savingsCurrent || 12500}</span>
                          </div>
                          <div className="w-full h-1.5 bg-sao-bg rounded-full overflow-hidden">
                            <div className="h-full bg-teal-400" style={{ width: '50%' }} />
                          </div>
                        </div>
                      )}

                      {/* Feature 4: No-Spend Streak */}
                      {config.noSpendStreak !== false && (
                        <div className="flex justify-between items-center text-[11px] bg-sao-surface/50 p-2 rounded border border-sao-border/50">
                          <span className="text-sao-text/60">Frugality No-Spend Streak:</span>
                          <span className="font-bold text-teal-400">{finData.noSpendStreak || 4} Days 🔥</span>
                        </div>
                      )}

                      {/* Feature 5: Discipline Rating */}
                      {config.disciplineRating !== false && (
                        <div className="flex justify-between items-center text-[11px] bg-sao-surface/50 p-2 rounded border border-sao-border/50">
                          <span className="text-sao-text/60">Financial Discipline:</span>
                          <div className="flex gap-1">
                            {[1, 2, 3, 4, 5].map(star => (
                              <button
                                key={star}
                                onClick={() => updateModuleData('finance', { disciplineScore: star })}
                                className={`text-xs ${star <= (finData.disciplineScore || 4) ? 'text-teal-400' : 'text-sao-text/30'}`}
                              >
                                ★
                              </button>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* 9. MINDSET MODULE */}
                {cat.id === 'mindset' && (() => {
                  const mData = arcState.data?.mindset || {};
                  const safeQuoteIdx = (typeof mData.quoteIdx === 'number' && !isNaN(mData.quoteIdx))
                    ? Math.abs(mData.quoteIdx) % STOIC_QUOTES.length
                    : 0;
                  const stoicQuote = STOIC_QUOTES[safeQuoteIdx] || STOIC_QUOTES[0];

                  return (
                    <div className="space-y-3 mt-3 text-xs">
                      {/* Feature 1: Daily Stoic Principle */}
                      {config.dailyStoic !== false && (
                        <div className="p-2.5 rounded bg-indigo-500/10 border-l-2 border-indigo-400 text-[11px] space-y-1">
                          <div className="flex justify-between">
                            <span className="text-[10px] text-indigo-400 font-bold">{stoicQuote.principle}</span>
                            <button
                              onClick={() => updateModuleData('mindset', prev => ({ quoteIdx: ((prev.quoteIdx ?? 0) + 1) % STOIC_QUOTES.length }))}
                              className="text-[9px] hover:underline text-sao-text/60"
                            >
                              [Next]
                            </button>
                          </div>
                          <p className="text-white italic">"{stoicQuote.text}"</p>
                          <span className="text-[10px] text-sao-text/50 block text-right">— {stoicQuote.author}</span>
                        </div>
                      )}

                      {/* Feature 2: Morning Prime Objective */}
                      {config.morningFocus !== false && (
                        <div className="bg-sao-bg p-2.5 rounded-lg border border-sao-border space-y-1">
                          <span className="text-[10px] text-indigo-400 font-bold block">PRIME INTENTION TODAY:</span>
                          <input
                            type="text"
                            value={mData.morningObjective || ''}
                            onChange={(e) => updateModuleData('mindset', { morningObjective: e.target.value })}
                            placeholder="Declare your primary mission..."
                            className="w-full bg-sao-surface border border-sao-border rounded px-2 py-1 text-xs text-white"
                          />
                        </div>
                      )}

                      {/* Feature 3: Evening Wins */}
                      {config.eveningWins !== false && (
                        <div className="bg-sao-surface/50 p-2.5 rounded-lg border border-sao-border/50 space-y-1">
                          <span className="text-[10px] text-sao-mint font-bold block">DAILY VICTORIES (3):</span>
                          {(mData.eveningWins || []).slice(0, 3).map((win, i) => (
                            <div key={i} className="flex items-center gap-1.5 text-[11px] text-sao-text/80">
                              <span className="text-sao-mint">✓</span>
                              <span className="truncate">{win}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Feature 4: Mental Clarity Rating */}
                      {config.clarityRating !== false && (
                        <div className="flex justify-between items-center text-[11px] bg-sao-surface/50 p-2 rounded border border-sao-border/50">
                          <span className="text-sao-text/60">Mental Clarity Rating:</span>
                          <span className="font-bold text-indigo-400">{mData.clarityRating || 8} / 10 Optimal</span>
                        </div>
                      )}

                      {/* Feature 5: Re-framing Exercise */}
                      {config.reframingExercise !== false && (
                        <div className="p-2 rounded bg-sao-surface/40 border border-sao-border/50 text-[11px] text-sao-text/70">
                          <strong className="text-white block text-[10px]">COGNITIVE RE-FRAME:</strong>
                          Obstacles are not barricades; they are live friction tests building academic resilience.
                        </div>
                      )}
                    </div>
                  );
                })()}

                {/* 10. NOTEPAD / MISC ACHIEVEMENTS MODULE (EXPLICITLY REQUESTED) */}
                {cat.id === 'notepad' && (() => {
                  const npData = arcState.data.notepad || {};

                  return (
                    <div className="space-y-3 mt-3 text-xs">
                      {/* Feature 1: Miscellaneous Achievements Done Log */}
                      {config.achievementsList !== false && (
                        <div className="bg-sao-bg p-2.5 rounded-lg border border-sao-border space-y-2">
                          <div className="flex justify-between items-center text-[10px] text-rose-400 font-bold border-b border-sao-border pb-1">
                            <span>MISC ACHIEVEMENTS LOG:</span>
                            <span>{(npData.achievements || []).length} Recorded</span>
                          </div>

                          <div className="max-h-28 overflow-y-auto space-y-1.5 custom-scrollbar pr-1">
                            {(npData.achievements || []).map((ach) => (
                              <div key={ach.id} className="p-1.5 bg-sao-surface rounded border border-sao-border/50 flex justify-between items-center text-[11px]">
                                <div className="truncate pr-2">
                                  <span className="text-white font-bold block truncate">{ach.title}</span>
                                  <span className="text-[9px] text-sao-text/50">{ach.tag} • {ach.date}</span>
                                </div>
                                <button
                                  onClick={() => updateModuleData('notepad', prev => ({
                                    achievements: (prev.achievements || []).filter(a => a.id !== ach.id)
                                  }))}
                                  className="text-sao-text/40 hover:text-red-400 p-0.5"
                                  title="Remove Achievement"
                                >
                                  <Trash2 size={11} />
                                </button>
                              </div>
                            ))}
                          </div>

                          {/* Quick Input to Add Misc Achievement */}
                          <div className="flex gap-1.5 pt-1">
                            <input
                              type="text"
                              value={newAchievementText}
                              onChange={(e) => setNewAchievementText(e.target.value)}
                              placeholder="New miscellaneous win..."
                              className="flex-1 bg-sao-surface border border-sao-border rounded px-2 py-0.5 text-xs text-white"
                            />
                            <select
                              value={newAchievementTag}
                              onChange={(e) => setNewAchievementTag(e.target.value)}
                              className="bg-sao-surface border border-sao-border rounded px-1.5 py-0.5 text-[10px] text-rose-300"
                            >
                              <option value="General">Gen</option>
                              <option value="Fitness">Fit</option>
                              <option value="Tech">Tech</option>
                              <option value="Academic">Acad</option>
                              <option value="Life">Life</option>
                            </select>
                            <button
                              onClick={() => {
                                if (!newAchievementText.trim()) return;
                                const newAch = {
                                  id: `ach_${Date.now()}`,
                                  title: newAchievementText.trim(),
                                  date: 'Just now',
                                  tag: newAchievementTag
                                };
                                updateModuleData('notepad', prev => ({
                                  achievements: [newAch, ...(prev.achievements || [])],
                                  bountyXP: (prev.bountyXP || 0) + 25
                                }));
                                setNewAchievementText('');
                                store.addToast("Achievement Logged: +25 XP");
                              }}
                              className="px-2 py-0.5 bg-rose-500 hover:bg-rose-600 text-white rounded text-xs font-bold shrink-0 flex items-center gap-1"
                            >
                              <Plus size={12} /> Add
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Feature 2: Quick Scratchpad Text Memo */}
                      {config.quickScratchpad !== false && (
                        <div className="space-y-1">
                          <span className="text-[10px] text-sao-text/50 uppercase block">FIELD SCRATCHPAD:</span>
                          <textarea
                            rows="3"
                            value={npData.scratchpadText || ''}
                            onChange={(e) => updateModuleData('notepad', { scratchpadText: e.target.value })}
                            placeholder="Type persistent field notes..."
                            className="w-full bg-sao-surface border border-sao-border rounded p-2 text-xs text-white font-mono focus:border-rose-400 focus:outline-none resize-none"
                          />
                        </div>
                      )}

                      {/* Feature 3: Pinned Milestones Checklist */}
                      {config.pinnedMilestones !== false && (
                        <div className="space-y-1.5 bg-sao-surface/40 p-2.5 rounded-lg border border-sao-border/50">
                          <span className="text-[10px] text-sao-text/50 uppercase block">PINNED MILESTONES:</span>
                          {(npData.milestones || []).map((ms, idx) => (
                            <label key={ms.id} className="flex items-center justify-between text-[11px] cursor-pointer">
                              <span className={ms.done ? 'line-through text-sao-text/40 truncate' : 'text-white truncate'}>
                                {ms.text}
                              </span>
                              <input
                                type="checkbox"
                                checked={ms.done}
                                onChange={() => {
                                  const nextMs = [...(npData.milestones || [])];
                                  nextMs[idx].done = !nextMs[idx].done;
                                  updateModuleData('notepad', { milestones: nextMs });
                                }}
                                className="accent-rose-400"
                              />
                            </label>
                          ))}
                          <div className="flex gap-1.5 pt-1">
                            <input
                              type="text"
                              value={newMilestoneText}
                              onChange={(e) => setNewMilestoneText(e.target.value)}
                              placeholder="New milestone..."
                              className="flex-1 bg-sao-bg border border-sao-border rounded px-2 py-0.5 text-xs text-white"
                            />
                            <button
                              onClick={() => {
                                if (!newMilestoneText.trim()) return;
                                const newMs = {
                                  id: `ms_${Date.now()}`,
                                  text: newMilestoneText.trim(),
                                  done: false
                                };
                                updateModuleData('notepad', prev => ({
                                  milestones: [...(prev.milestones || []), newMs]
                                }));
                                setNewMilestoneText('');
                                store.addToast("Milestone Added");
                              }}
                              className="px-2 py-0.5 bg-sao-surface border border-sao-border hover:border-rose-400 text-white rounded text-[10px]"
                            >
                              + Add
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Feature 4: Achievement XP Counter */}
                      {config.achievementXP !== false && (
                        <div className="flex justify-between items-center text-[11px] bg-rose-500/10 border border-rose-500/30 p-2 rounded">
                          <span className="text-rose-400 font-bold">Total Bounty XP:</span>
                          <span className="font-bold text-white">{npData.bountyXP || 380} XP Points</span>
                        </div>
                      )}

                      {/* Feature 5: Export / Copy Field Notes */}
                      {config.notesExporter !== false && (
                        <button
                          onClick={() => {
                            const notesContent = `TACTICAL FIELD NOTES:\n${npData.scratchpadText || ''}\n\nACHIEVEMENTS:\n${(npData.achievements || []).map(a => `• ${a.title} (${a.tag})`).join('\n')}`;
                            navigator.clipboard?.writeText?.(notesContent);
                            store.addToast("Field notes copied to clipboard");
                          }}
                          className="w-full py-1.5 bg-sao-surface hover:bg-white/10 border border-sao-border rounded text-[11px] text-white flex items-center justify-center gap-1.5 transition-colors"
                        >
                          <Copy size={12} className="text-rose-400" />
                          <span>Copy Field Notes to Clipboard</span>
                        </button>
                      )}
                    </div>
                  );
                })()}

              </div>

              {/* Card Footer Status */}
              <div className="pt-2 border-t border-sao-border/40 flex justify-between items-center text-[10px] text-sao-text/40">
                <span>STATUS: OPERATIONAL</span>
                <span>{Object.values(config).filter(Boolean).length} / 5 FEATURES ON</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
