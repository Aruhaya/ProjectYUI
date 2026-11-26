import { useState } from 'react';
import {
  calculateSafeLine,
  calculateMSE,
  calculateISA,
  calculateProjectedSGPA,
  calculateRealisticTargets,
  GRADING_SCALE
} from '../../logic/grading';
import {
  Plus,
  Trash2,
  Award,
  ShieldAlert,
  Sparkles,
  BookOpen,
  Settings,
  Target,
  Sliders,
  TrendingUp,
  Gauge,
  Lightbulb,
  CheckCircle2,
  Compass,
  RotateCcw,
  Zap
} from 'lucide-react';

let _asgCounter = 8000;
const generateSafeAsgId = () => `yui-asg-${_asgCounter++}`;

export default function BreachProtocol({ subjects, store }) {
  // Labs do not get their own target scores; only Theory subjects get target scores
  const theorySubjects = subjects.filter(s => s.type !== 'LAB');

  const [selectedSubId, setSelectedSubId] = useState(theorySubjects[0]?.id || 'bsc12');
  const [showConfigPanel, setShowConfigPanel] = useState(false);
  const [newAsg, setNewAsg] = useState({ title: '', obtained: '', total: '' });
  const [interactiveMse2, setInteractiveMse2] = useState(null);

  // Locate current subject
  const sub = theorySubjects.find(s => s.id === selectedSubId) || theorySubjects[0] || subjects[0];

  // Config & Marks from state
  const config = sub.config || {
    maxMarks: sub.maxMarks || 75,
    maxISA: sub.maxISA || 15,
    maxMSE: sub.maxMSE || 20,
    maxESE: sub.maxESE || 40,
    mseMode: 'AVERAGE',
    isaRule: sub.id === 'bsc12' ? 'BEST_10_OF_11' : 'ALL'
  };

  const marks = sub.marks || {
    assignments: [],
    mse1: '',
    mse2: ''
  };

  const targetPoints = typeof sub.targetPoints === 'number' ? sub.targetPoints : 9;

  // Global projected SGPA calculated across Theory courses
  const projectedSGPA = calculateProjectedSGPA(subjects);

  // Effective MSE & ISA
  const effectiveMSE = calculateMSE(marks.mse1, marks.mse2, config.mseMode, config.maxMSE);
  const effectiveISA = calculateISA(marks.assignments, config.maxISA, config.isaRule);

  // Safe line for ESE
  const safeLineResult = calculateSafeLine(
    targetPoints,
    effectiveISA,
    effectiveMSE,
    config.maxMarks,
    config.maxESE
  );

  const minPassingESE = Math.ceil(0.40 * config.maxESE);
  const minPassingTotal = Math.ceil(0.40 * config.maxMarks);
  const currentPreExam = Number((effectiveISA + effectiveMSE).toFixed(2));
  const selectedGrade = GRADING_SCALE.find(g => g.points === targetPoints);

  // Trajectory & Realistic Targets Engine Analysis
  const trajectory = calculateRealisticTargets(sub, targetPoints);

  // Check if MSE-2 is already entered
  const isMse2Done = marks.mse2 !== '' && marks.mse2 !== null && marks.mse2 !== undefined && !isNaN(Number(marks.mse2));

  // Active simulated MSE-2 for what-if slider
  const activeSliderValue = interactiveMse2 !== null
    ? interactiveMse2
    : (isMse2Done
        ? Number(marks.mse2)
        : (trajectory?.scenarios?.pace?.targetMse2 ?? Math.round(config.maxMSE * 0.75)));

  const sliderEffectiveMse = calculateMSE(marks.mse1, activeSliderValue, config.mseMode, config.maxMSE);
  const sliderSafeLine = calculateSafeLine(
    targetPoints,
    effectiveISA,
    sliderEffectiveMse,
    config.maxMarks,
    config.maxESE
  );

  // Handlers for persistent store updates
  const handleTargetChange = (pts) => {
    store.updateSubjectTarget(selectedSubId, Number(pts));
  };

  const handleMseChange = (field, value) => {
    store.updateSubjectMarks(selectedSubId, {
      ...marks,
      [field]: value
    });
  };

  const handleConfigChange = (field, value) => {
    store.updateSubjectConfig(selectedSubId, {
      [field]: value
    });
  };

  const handleAddAssignment = () => {
    const obt = Number(newAsg.obtained);
    const tot = Number(newAsg.total);
    if (!isNaN(obt) && !isNaN(tot) && tot > 0) {
      const nextList = [
        ...(marks.assignments || []),
        {
          id: generateSafeAsgId(),
          title: newAsg.title.trim() || `Activity ${(marks.assignments?.length || 0) + 1}`,
          obtained: Math.min(obt, tot),
          total: tot
        }
      ];
      store.updateSubjectMarks(selectedSubId, {
        assignments: nextList
      });
      setNewAsg({ title: '', obtained: '', total: '' });
      store.addToast("Activity Logged");
    }
  };

  const handleRemoveAssignment = (asgId) => {
    const nextList = (marks.assignments || []).filter(a => a.id !== asgId);
    store.updateSubjectMarks(selectedSubId, {
      assignments: nextList
    });
  };

  const applyScenarioTarget = (targetMse2) => {
    setInteractiveMse2(targetMse2);
    store.updateSubjectMarks(selectedSubId, {
      ...marks,
      mse2: targetMse2
    });
    store.addToast(`Applied MSE-2 Target: ${targetMse2} M`);
  };

  const resetMse2ForSimulation = () => {
    store.updateSubjectMarks(selectedSubId, {
      ...marks,
      mse2: ''
    });
    setInteractiveMse2(null);
    store.addToast("MSE-2 reset to simulation mode");
  };

  return (
    <div className="space-y-8 animate-fade-in font-mono">
      {/* SECTION HEADER & LIVE PROJECTED SGPA RADAR */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-sao-border pb-4">
        <div>
          <h2 className="text-3xl font-bold font-orbitron text-sao-purple tracking-wide">
            BREACH PROTOCOL: CGPA
          </h2>
          <p className="text-xs text-sao-text/60 mt-1">
            Exam Safe-Line Predictor & Absolute Grade Forecaster • Theory Target Architecture
          </p>
        </div>

        {/* Live Projected SGPA Meter */}
        <div className="flex items-center gap-3 bg-sao-surface px-4 py-2.5 rounded-xl border border-sao-purple/40">
          <Target size={18} className="text-sao-purple" />
          <div>
            <span className="text-[10px] text-sao-text/60 uppercase block">PROJECTED SGPA</span>
            <div className="flex items-baseline gap-1">
              <span className="text-xl font-bold font-orbitron text-sao-purple">
                {projectedSGPA.toFixed(2)}
              </span>
              <span className="text-xs text-sao-text/40">/ 10.00</span>
            </div>
          </div>
        </div>
      </div>

      {/* GLOBAL TARGET PRESET BAR */}
      <div className="sao-panel p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border border-sao-border/80">
        <div className="flex items-center gap-2">
          <Sliders size={16} className="text-sao-blue" />
          <span className="text-xs font-bold text-sao-text">GLOBAL SGPA PRESET:</span>
          <span className="text-[11px] text-sao-text/50 hidden md:inline">Batch-assign target pointer across all 6 Theory nodes</span>
        </div>

        <div className="flex flex-wrap gap-1.5">
          {[
            { label: 'ALL 10.0 [O]', pts: 10, color: 'hover:border-sao-peach text-sao-peach' },
            { label: 'ALL 9.0 [A+]', pts: 9,  color: 'hover:border-sao-mint text-sao-mint' },
            { label: 'ALL 8.0 [A]',  pts: 8,  color: 'hover:border-sao-blue text-sao-blue' },
            { label: 'ALL 7.0 [B+]', pts: 7,  color: 'hover:border-sao-purple text-sao-purple' },
            { label: 'ALL 6.0 [B]',  pts: 6,  color: 'hover:border-sao-pink text-sao-pink' }
          ].map(preset => (
            <button
              key={preset.pts}
              onClick={() => store.setGlobalTargetPreset(preset.pts)}
              className={`px-2.5 py-1 rounded bg-sao-bg border border-sao-border text-xs font-bold font-mono transition-colors ${preset.color}`}
            >
              {preset.label}
            </button>
          ))}
        </div>
      </div>

      {/* MAIN TWO-COLUMN WORKBENCH */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: SUBJECT CONTROLS & WEIGHTAGE EDITOR (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* 1. NODE SELECTOR & INDIVIDUAL TARGET GRADE */}
          <div className="sao-panel p-6 border-t-2 border-sao-purple space-y-4">
            <div className="flex justify-between items-center border-b border-sao-border pb-2">
              <h3 className="text-base font-bold font-orbitron text-sao-purple flex items-center gap-2">
                <Award size={18} />
                TARGET NODE CONFIGURATION
              </h3>

              <button
                onClick={() => setShowConfigPanel(!showConfigPanel)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded text-xs transition-all ${
                  showConfigPanel
                    ? 'bg-sao-purple text-sao-bg font-bold'
                    : 'bg-sao-bg border border-sao-border text-sao-text/60 hover:text-white'
                }`}
              >
                <Settings size={13} />
                <span>{showConfigPanel ? 'HIDE CONFIG' : 'CONFIG OVERRIDE'}</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-sao-text/60 block mb-1">SELECT THEORY SUBJECT</label>
                <select
                  value={selectedSubId}
                  onChange={(e) => {
                    setSelectedSubId(e.target.value);
                    setInteractiveMse2(null);
                  }}
                  className="w-full bg-sao-bg border border-sao-border rounded-lg p-2.5 text-xs text-sao-text focus:outline-none focus:border-sao-purple font-mono"
                >
                  {theorySubjects.map(s => (
                    <option key={s.id} value={s.id}>
                      {s.code}: {s.name} ({s.credits} CR • Target: {s.targetPoints || 9} Pt)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="text-xs text-sao-text/60 block mb-1">INDIVIDUAL TARGET GRADE</label>
                <select
                  value={targetPoints}
                  onChange={(e) => handleTargetChange(e.target.value)}
                  className="w-full bg-sao-bg border border-sao-border rounded-lg p-2.5 text-xs text-sao-text focus:outline-none focus:border-sao-purple font-mono font-bold"
                >
                  {GRADING_SCALE.map(g => (
                    <option key={g.points} value={g.points}>
                      Grade {g.grade} ({g.points} Pts) • {g.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* INLINE SUBJECT CONFIG & WEIGHTAGE OVERRIDE PANEL */}
            {showConfigPanel && (
              <div className="p-4 rounded-xl bg-sao-bg/80 border border-sao-purple/40 space-y-4 animate-fade-in text-xs">
                <div className="flex justify-between items-center border-b border-sao-border pb-1">
                  <span className="font-bold text-sao-purple uppercase">
                    Weightage & Rule Overrides for {sub.code}
                  </span>
                  <span className="text-[10px] text-sao-text/50">Auto-persisted to LocalStorage</span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  <div>
                    <label className="text-[10px] text-sao-text/50 block">MAX TOTAL</label>
                    <input
                      type="number"
                      value={config.maxMarks}
                      onChange={(e) => handleConfigChange('maxMarks', Number(e.target.value))}
                      className="w-full bg-sao-surface border border-sao-border rounded p-1.5 text-center text-white font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-sao-text/50 block">MAX ISA</label>
                    <input
                      type="number"
                      value={config.maxISA}
                      onChange={(e) => handleConfigChange('maxISA', Number(e.target.value))}
                      className="w-full bg-sao-surface border border-sao-border rounded p-1.5 text-center text-sao-mint font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-sao-text/50 block">MAX MSE</label>
                    <input
                      type="number"
                      value={config.maxMSE}
                      onChange={(e) => handleConfigChange('maxMSE', Number(e.target.value))}
                      className="w-full bg-sao-surface border border-sao-border rounded p-1.5 text-center text-sao-peach font-bold"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-sao-text/50 block">MAX ESE</label>
                    <input
                      type="number"
                      value={config.maxESE}
                      onChange={(e) => handleConfigChange('maxESE', Number(e.target.value))}
                      className="w-full bg-sao-surface border border-sao-border rounded p-1.5 text-center text-sao-purple font-bold"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="text-[10px] text-sao-text/50 block mb-1">MSE CALCULATION MODE</label>
                    <select
                      value={config.mseMode}
                      onChange={(e) => handleConfigChange('mseMode', e.target.value)}
                      className="w-full bg-sao-surface border border-sao-border rounded p-2 text-xs text-white"
                    >
                      <option value="AVERAGE">AVERAGE: (MSE-1 + MSE-2) / 2</option>
                      <option value="SINGLE">SINGLE MSE (MSE-1 Only)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10px] text-sao-text/50 block mb-1">ISA AGGREGATION RULE</label>
                    <select
                      value={config.isaRule}
                      onChange={(e) => handleConfigChange('isaRule', e.target.value)}
                      className="w-full bg-sao-surface border border-sao-border rounded p-2 text-xs text-white"
                    >
                      <option value="ALL">ALL ASSIGNMENTS (Cumulative %)</option>
                      <option value="BEST_10_OF_11">BEST 10 OF 11 (Maths-I Standard)</option>
                    </select>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* 2. PERSISTENT MSE INPUTS */}
          <div className="sao-panel p-6 border-t-2 border-sao-peach space-y-4">
            <div className="flex justify-between items-center border-b border-sao-border pb-2">
              <h3 className="text-base font-bold font-orbitron text-sao-peach flex items-center gap-2">
                <Sparkles size={18} />
                MID-SEMESTER EVALUATION (MSE)
              </h3>
              <div className="flex items-center gap-2">
                {isMse2Done && (
                  <span className="text-[10px] bg-sao-mint/20 text-sao-mint border border-sao-mint/40 px-2 py-0.5 rounded font-bold">
                    ✓ MSE-2 RECORDED
                  </span>
                )}
                <span className="text-xs text-sao-peach font-bold">
                  Max: {config.maxMSE} Marks
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-sao-bg/50 p-3 rounded-lg border border-sao-border/50">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs text-sao-text/70">MSE-1 Score</span>
                    <span className="text-[10px] text-sao-text/40">Max {config.maxMSE}</span>
                  </div>
                  <input
                    type="number"
                    step="0.5"
                    min="0"
                    max={config.maxMSE}
                    placeholder="e.g. 17"
                    value={marks.mse1}
                    onChange={(e) => handleMseChange('mse1', e.target.value)}
                    className="w-full bg-sao-surface border border-sao-border rounded p-2 text-white text-sm font-bold focus:outline-none focus:border-sao-peach"
                  />
                </div>

                <div className="bg-sao-bg/50 p-3 rounded-lg border border-sao-border/50">
                  <div className="flex justify-between items-center mb-1">
                    <span className="text-xs text-sao-text/70">MSE-2 Score</span>
                    <span className="text-[10px] text-sao-text/40">Max {config.maxMSE}</span>
                  </div>
                  <input
                    type="number"
                    step="0.5"
                    min="0"
                    max={config.maxMSE}
                    placeholder="e.g. 18"
                    disabled={config.mseMode === 'SINGLE'}
                    value={marks.mse2}
                    onChange={(e) => {
                      handleMseChange('mse2', e.target.value);
                      setInteractiveMse2(e.target.value !== '' ? Number(e.target.value) : null);
                    }}
                    className={`w-full bg-sao-surface border rounded p-2 text-sm font-bold focus:outline-none ${
                      isMse2Done
                        ? 'border-sao-mint text-sao-mint shadow-[0_0_8px_rgba(134,239,172,0.2)]'
                        : 'border-sao-border text-white focus:border-sao-peach'
                    }`}
                  />
                </div>
              </div>

              <div className="flex justify-between items-center bg-sao-bg/70 px-4 py-2.5 rounded-lg border border-sao-peach/30 text-xs">
                <span className="text-sao-text/70">
                  Effective MSE ({config.mseMode}):
                </span>
                <span className="text-sm font-bold text-sao-peach font-orbitron">
                  {effectiveMSE} <span className="text-xs text-sao-text/40">/ {config.maxMSE} M</span>
                </span>
              </div>
            </div>
          </div>

          {/* 3. PERSISTENT ISA ASSIGNMENTS & RULES */}
          <div className="sao-panel p-6 border-t-2 border-sao-blue space-y-4">
            <div className="flex justify-between items-center border-b border-sao-border pb-2">
              <div className="flex items-center gap-2">
                <BookOpen size={18} className="text-sao-blue" />
                <h3 className="text-base font-bold font-orbitron text-sao-blue">
                  IN-SEMESTER ASSESSMENT (ISA)
                </h3>
              </div>
              <div className="flex items-center gap-2 text-xs font-bold font-orbitron text-sao-mint">
                <span>{effectiveISA} / {config.maxISA} M</span>
              </div>
            </div>

            {config.isaRule === 'BEST_10_OF_11' && (
              <div className="bg-sao-blue/10 border border-sao-blue/30 px-3 py-1.5 rounded text-[11px] text-sao-blue flex justify-between items-center">
                <span>RULE: Best 10 of 11 Assignments Mode Engaged</span>
                <span>{(marks.assignments || []).length} / 11 Logged</span>
              </div>
            )}

            {/* List of Persistent Assignments */}
            <div className="space-y-2 max-h-44 overflow-y-auto pr-1 custom-scrollbar text-xs">
              {(marks.assignments || []).map((asg, idx) => (
                <div
                  key={asg.id}
                  className="flex justify-between items-center bg-sao-bg/60 px-3 py-2 rounded-lg border border-sao-border/40"
                >
                  <span className="text-sao-text/80 truncate max-w-[200px]">
                    {idx + 1}. {asg.title}
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="text-white font-bold">{asg.obtained} / {asg.total}</span>
                    <button
                      onClick={() => handleRemoveAssignment(asg.id)}
                      className="text-sao-text/30 hover:text-sao-pink transition-colors"
                      title="Delete assignment"
                    >
                      <Trash2 size={13} />
                    </button>
                  </div>
                </div>
              ))}
              {(!marks.assignments || marks.assignments.length === 0) && (
                <p className="text-xs text-sao-text/40 text-center py-2">
                  No assignments recorded for this subject yet.
                </p>
              )}
            </div>

            {/* Add New Assignment Inline */}
            <div className="grid grid-cols-12 gap-2 pt-1">
              <input
                type="text"
                placeholder="Activity Title (e.g. Tut 3)"
                value={newAsg.title}
                onChange={(e) => setNewAsg({ ...newAsg, title: e.target.value })}
                className="col-span-5 bg-sao-bg border border-sao-border rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-sao-blue"
              />
              <input
                type="number"
                step="0.5"
                placeholder="Score"
                value={newAsg.obtained}
                onChange={(e) => setNewAsg({ ...newAsg, obtained: e.target.value })}
                className="col-span-3 bg-sao-bg border border-sao-border rounded-lg px-2 py-1.5 text-xs text-center text-white focus:outline-none focus:border-sao-blue"
              />
              <input
                type="number"
                step="0.5"
                placeholder="Out of"
                value={newAsg.total}
                onChange={(e) => setNewAsg({ ...newAsg, total: e.target.value })}
                className="col-span-2 bg-sao-bg border border-sao-border rounded-lg px-2 py-1.5 text-xs text-center text-white focus:outline-none focus:border-sao-blue"
              />
              <button
                onClick={handleAddAssignment}
                className="col-span-2 bg-sao-blue/20 border border-sao-blue text-sao-blue hover:bg-sao-blue hover:text-sao-bg transition-colors rounded-lg flex items-center justify-center"
                title="Add Activity"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: RADAR VIEW OF REQUIRED ESE TARGET MARKS (5 Cols) */}
        <div className="lg:col-span-5 space-y-6 flex flex-col">
          
          <div className="sao-panel p-6 border-t-2 border-sao-purple flex-1 flex flex-col justify-between items-center text-center relative overflow-hidden min-h-[400px]">
            <div className="absolute inset-0 bg-sao-purple/5 border border-sao-purple/20 m-3 rounded-xl pointer-events-none" />

            <div className="relative z-10 pt-2">
              <div className="flex items-center justify-center gap-1.5 text-sao-text/50 text-[11px] uppercase tracking-widest">
                <BookOpen size={14} className="text-sao-blue" />
                <span>{sub.code} • REQUIRED ESE TARGET</span>
              </div>
              <p className="text-xs text-sao-purple font-bold mt-1">
                Target: Grade {selectedGrade?.grade} ({selectedGrade?.points} Pts • {selectedGrade?.minPercent}%+)
              </p>
            </div>

            {/* Giant Score Display */}
            <div className="relative z-10 my-4">
              <div className={`text-7xl font-bold font-orbitron tracking-tight ${
                safeLineResult.status === 'EXCEEDS_MAX' || safeLineResult.status === 'UNATTAINABLE_PASS'
                  ? 'text-red-500 drop-shadow-[0_0_20px_rgba(239,68,68,0.6)]'
                  : 'text-sao-purple drop-shadow-[0_0_20px_rgba(216,180,254,0.5)]'
              }`}>
                {safeLineResult.requiredESE}
              </div>
              <p className="text-xs text-sao-text/50 font-mono mt-2">
                Out of <span className="text-white font-bold">{config.maxESE} Marks Max</span>
              </p>
            </div>

            {/* Status Feedback & Calculations */}
            <div className="relative z-10 w-full space-y-3 pb-2 text-xs">
              {safeLineResult.status === 'EXCEEDS_MAX' && (
                <div className="bg-red-500/15 border border-red-500 text-red-400 p-3 rounded-lg animate-pulse flex items-center justify-center gap-2">
                  <ShieldAlert size={16} />
                  <span>{safeLineResult.message}</span>
                </div>
              )}

              {safeLineResult.status === 'UNATTAINABLE_PASS' && (
                <div className="bg-red-500/15 border border-red-500 text-red-400 p-3 rounded-lg animate-pulse">
                  <span>{safeLineResult.message}</span>
                </div>
              )}

              {safeLineResult.status === 'SAFE' && (
                <div className={`p-3 rounded-lg border ${
                  safeLineResult.isFloorApplied
                    ? 'bg-sao-peach/15 border-sao-peach text-sao-peach'
                    : 'bg-sao-mint/15 border-sao-mint text-sao-mint'
                }`}>
                  <span>{safeLineResult.message}</span>
                </div>
              )}

              {/* Score Breakdown Summary */}
              <div className="bg-sao-bg/70 p-3.5 rounded-lg border border-sao-border/50 text-left space-y-1.5 text-[11px]">
                <div className="flex justify-between">
                  <span className="text-sao-text/60">Current Internal (ISA + MSE):</span>
                  <span className="font-bold text-white">{currentPreExam} / {config.maxISA + config.maxMSE} M</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sao-text/60">Mandatory 40% ESE Passing Floor:</span>
                  <span className="font-bold text-sao-purple">{minPassingESE} / {config.maxESE} M</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sao-text/60">Overall Course 40% Floor:</span>
                  <span className="font-bold text-sao-peach">{minPassingTotal} / {config.maxMarks} M</span>
                </div>
                {typeof safeLineResult.requiredESE === 'number' && (
                  <div className="flex justify-between pt-1 border-t border-sao-border/50 text-xs">
                    <span className="text-sao-text">Projected Total Score:</span>
                    <span className="font-bold text-sao-mint font-orbitron">
                      {Math.min(config.maxMarks, currentPreExam + safeLineResult.requiredESE)} / {config.maxMarks} M
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* DUAL-STAGE TARGET SYSTEM: DETECTS IF MSE-2 IS ENTERED OR PENDING */}
      {trajectory?.hasMSE2 && (
        <div className="sao-panel p-6 border-t-2 border-sao-mint space-y-6">
          
          {/* CASE 1: MSE-2 HAS ALREADY BEEN COMPLETED */}
          {trajectory.isMse2Completed ? (
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-sao-border pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 size={20} className="text-sao-mint" />
                    <h3 className="text-xl font-bold font-orbitron text-white tracking-wide">
                      MSE-2 COMPLETE • ESE FINAL SPRINT ROADMAP
                    </h3>
                  </div>
                  <p className="text-xs text-sao-text/60 mt-0.5">
                    In-Semester evaluations finalized. Pure focus on terminal ESE target execution.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="bg-sao-bg/80 px-4 py-2 rounded-xl border border-sao-mint/40 text-xs flex items-center gap-2">
                    <Zap size={15} className="text-sao-mint" />
                    <div>
                      <span className="text-[10px] text-sao-text/50 block">FINAL IN-SEM STANDING</span>
                      <span className="font-bold text-sao-mint font-orbitron">
                        {trajectory.finalInSem} / {trajectory.maxInSem} M
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={resetMse2ForSimulation}
                    className="p-2 bg-sao-bg border border-sao-border hover:border-sao-peach text-sao-text/60 hover:text-sao-peach rounded-xl text-xs flex items-center gap-1.5 transition-colors"
                    title="Clear MSE-2 to re-simulate target scenarios"
                  >
                    <RotateCcw size={14} />
                    <span className="hidden sm:inline">SIMULATE AGAIN</span>
                  </button>
                </div>
              </div>

              {/* Sprint Summary Cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-sao-bg/70 p-4 rounded-xl border border-sao-border space-y-2">
                  <span className="text-[10px] text-sao-text/50 uppercase block">LOCKED IN-SEM MATRIX</span>
                  <div className="space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-sao-text/60">MSE-1 Score:</span>
                      <span className="font-bold text-white">{marks.mse1 || 0} / {config.maxMSE} M</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sao-text/60">MSE-2 Cleared:</span>
                      <span className="font-bold text-sao-mint">{trajectory.recordedMse2} / {config.maxMSE} M</span>
                    </div>
                    <div className="flex justify-between pt-1 border-t border-sao-border/40">
                      <span className="text-sao-text/70">Averaged MSE Component:</span>
                      <span className="font-bold text-sao-peach">{trajectory.effectiveMse} / {config.maxMSE} M</span>
                    </div>
                  </div>
                </div>

                <div className="bg-sao-bg/70 p-4 rounded-xl border border-sao-mint/50 space-y-2 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] text-sao-text/50 uppercase block">TERMINAL ESE TARGET</span>
                    <div className="flex items-baseline gap-2 mt-1">
                      <span className="text-3xl font-bold font-orbitron text-sao-mint">
                        {trajectory.eseSprint.requiredESE}
                      </span>
                      <span className="text-xs text-sao-text/50">/ {trajectory.eseSprint.maxESE} M</span>
                    </div>
                  </div>
                  <div className="pt-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${trajectory.eseSprint.stress.color}`}>
                      {trajectory.eseSprint.stress.label} • {trajectory.eseSprint.stress.description}
                    </span>
                  </div>
                </div>

                <div className="bg-sao-bg/70 p-4 rounded-xl border border-sao-border space-y-2 flex flex-col justify-between">
                  <div>
                    <span className="text-[10px] text-sao-text/50 uppercase block">TARGET OUTCOME</span>
                    <p className="text-xs font-bold text-white mt-1">
                      Grade {trajectory.targetGrade} ({targetPoints} Points)
                    </p>
                    <p className="text-[11px] text-sao-text/60 mt-0.5">
                      Overall passing total required: {minPassingTotal} / {config.maxMarks} M
                    </p>
                  </div>
                  <div className="text-[11px] text-sao-text/50 bg-sao-surface/60 p-2 rounded">
                    Mandatory ESE Floor: <span className="text-sao-purple font-bold">{minPassingESE} / {config.maxESE} M</span>
                  </div>
                </div>
              </div>

              {/* Actionable Guidance Insights */}
              <div className="space-y-2">
                {trajectory.insights.map((insight, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 bg-sao-bg/60 p-3 rounded-lg border-l-2 border-sao-mint text-xs text-sao-text/80 leading-relaxed"
                  >
                    <Lightbulb size={15} className="text-sao-mint shrink-0 mt-0.5" />
                    <span>{insight}</span>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            /* CASE 2: MSE-2 IS PENDING (Strategic Forecast Scenarios & Simulator) */
            <div className="space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-sao-border pb-3">
                <div>
                  <div className="flex items-center gap-2">
                    <Compass size={20} className="text-sao-mint" />
                    <h3 className="text-xl font-bold font-orbitron text-white tracking-wide">
                      MSE-2 & ESE DUAL-STAGE TARGET STRATEGY
                    </h3>
                  </div>
                  <p className="text-xs text-sao-text/60 mt-0.5">
                    Deterministic Academic Trajectory Forecaster • Balances In-Sem Exam Push vs Final Exam Pressure
                  </p>
                </div>

                {/* Observed Academic Foundation */}
                <div className="flex items-center gap-3 bg-sao-bg/80 px-4 py-2 rounded-xl border border-sao-mint/40 text-xs">
                  <Gauge size={16} className="text-sao-mint" />
                  <div className="flex items-center gap-3">
                    <div>
                      <span className="text-[10px] text-sao-text/50 block">ATTENDANCE</span>
                      <span className="font-bold text-white">{trajectory.demonstratedAptitude.attendanceRate}%</span>
                    </div>
                    <div className="border-l border-sao-border pl-3">
                      <span className="text-[10px] text-sao-text/50 block">COURSEWORK</span>
                      <span className="font-bold text-sao-mint">{trajectory.demonstratedAptitude.isaRate}%</span>
                    </div>
                    <div className="border-l border-sao-border pl-3">
                      <span className="text-[10px] text-sao-text/50 block">MSE-1 BASE</span>
                      <span className="font-bold text-sao-peach">
                        {trajectory.demonstratedAptitude.mse1Score !== null
                          ? `${trajectory.demonstratedAptitude.mse1Score} M`
                          : 'Pending'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 3 Strategic Milestone Scenarios */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  {
                    scenario: trajectory.scenarios.pace,
                    color: 'border-sao-blue/50 hover:border-sao-blue',
                    accent: 'text-sao-blue',
                    subtitle: 'Based on observed coursework consistency and revision pace'
                  },
                  {
                    scenario: trajectory.scenarios.push,
                    color: 'border-sao-mint/60 hover:border-sao-mint bg-sao-mint/5',
                    accent: 'text-sao-mint',
                    subtitle: 'Recommended push to bring ESE requirement into safe comfort zone'
                  },
                  {
                    scenario: trajectory.scenarios.floor,
                    color: 'border-sao-peach/50 hover:border-sao-peach',
                    accent: 'text-sao-peach',
                    subtitle: 'Absolute minimum viable MSE-2 to keep this target alive on ESE'
                  }
                ].map(({ scenario, color, accent, subtitle }) => (
                  <div
                    key={scenario.type}
                    className={`p-4 rounded-xl bg-sao-bg/70 border ${color} flex flex-col justify-between space-y-3 transition-all`}
                  >
                    <div>
                      <div className="flex justify-between items-start mb-1">
                        <span className={`text-xs font-bold font-orbitron uppercase ${accent}`}>
                          {scenario.label}
                        </span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${scenario.stress.color}`}>
                          {scenario.stress.label}
                        </span>
                      </div>
                      <p className="text-[11px] text-sao-text/50 leading-relaxed mb-3">
                        {subtitle}
                      </p>

                      <div className="space-y-2 bg-sao-surface/60 p-3 rounded-lg border border-sao-border/40 text-xs">
                        <div className="flex justify-between">
                          <span className="text-sao-text/60">Target MSE-2:</span>
                          <span className="font-bold text-white font-orbitron">
                            {scenario.targetMse2} <span className="text-sao-text/40">/ {config.maxMSE} M</span>
                          </span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-sao-text/60">Effective Averaged MSE:</span>
                          <span className="font-bold text-sao-peach font-orbitron">
                            {scenario.effectiveMse} <span className="text-sao-text/40">/ {config.maxMSE} M</span>
                          </span>
                        </div>
                        <div className="flex justify-between pt-1 border-t border-sao-border/40">
                          <span className="text-sao-text/70">Required ESE Finals:</span>
                          <span className={`font-bold font-orbitron ${
                            typeof scenario.requiredESE === 'number' && scenario.requiredESE > config.maxESE
                              ? 'text-red-400'
                              : 'text-sao-mint'
                          }`}>
                            {scenario.requiredESE} <span className="text-sao-text/40">/ {config.maxESE} M</span>
                          </span>
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => applyScenarioTarget(scenario.targetMse2)}
                      className={`w-full py-1.5 rounded-lg border text-xs font-bold font-orbitron transition-all flex items-center justify-center gap-1.5 ${
                        marks.mse2 === scenario.targetMse2
                          ? 'bg-sao-mint text-sao-bg border-sao-mint'
                          : 'bg-sao-surface border-sao-border text-sao-text/70 hover:text-white hover:border-sao-blue'
                      }`}
                    >
                      <CheckCircle2 size={13} />
                      <span>{marks.mse2 === scenario.targetMse2 ? 'ACTIVE TARGET' : 'APPLY AS TARGET'}</span>
                    </button>
                  </div>
                ))}
              </div>

              {/* Interactive Dual-Stage What-If Slider Simulator */}
              <div className="p-4 rounded-xl bg-sao-bg/80 border border-sao-border space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <TrendingUp size={16} className="text-sao-blue" />
                    <span className="text-xs font-bold text-white">INTERACTIVE MSE-2 WHAT-IF SIMULATOR</span>
                  </div>
                  <span className="text-xs text-sao-blue font-bold font-orbitron">
                    Simulated MSE-2: {activeSliderValue} / {config.maxMSE} M
                  </span>
                </div>

                <input
                  type="range"
                  min="0"
                  max={config.maxMSE}
                  step="0.5"
                  value={activeSliderValue}
                  onChange={(e) => {
                    const val = Number(e.target.value);
                    setInteractiveMse2(val);
                    store.updateSubjectMarks(selectedSubId, {
                      ...marks,
                      mse2: val
                    });
                  }}
                  className="w-full accent-sao-blue cursor-pointer h-1.5 bg-sao-surface rounded-lg"
                />

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs pt-1">
                  <div className="bg-sao-surface p-2 rounded-lg border border-sao-border/50 text-center">
                    <span className="text-[10px] text-sao-text/50 block">SIMULATED MSE-2</span>
                    <span className="font-bold text-white font-orbitron">{activeSliderValue} / {config.maxMSE} M</span>
                  </div>
                  <div className="bg-sao-surface p-2 rounded-lg border border-sao-border/50 text-center">
                    <span className="text-[10px] text-sao-text/50 block">EFFECTIVE AVG MSE</span>
                    <span className="font-bold text-sao-peach font-orbitron">{sliderEffectiveMse} / {config.maxMSE} M</span>
                  </div>
                  <div className="bg-sao-surface p-2 rounded-lg border border-sao-border/50 text-center">
                    <span className="text-[10px] text-sao-text/50 block">CONSEQUENTIAL REQUIRED ESE</span>
                    <span className={`font-bold font-orbitron ${
                      typeof sliderSafeLine.requiredESE === 'number' && sliderSafeLine.requiredESE > config.maxESE
                        ? 'text-red-400'
                        : 'text-sao-mint'
                    }`}>
                      {sliderSafeLine.requiredESE} / {config.maxESE} M
                    </span>
                  </div>
                </div>
              </div>

              {/* Strategic Actionable Guidance Notes */}
              <div className="space-y-2">
                {trajectory.insights.map((insight, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-2 bg-sao-bg/60 p-3 rounded-lg border-l-2 border-sao-mint text-xs text-sao-text/80 leading-relaxed"
                  >
                    <Lightbulb size={15} className="text-sao-mint shrink-0 mt-0.5" />
                    <span>{insight}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
