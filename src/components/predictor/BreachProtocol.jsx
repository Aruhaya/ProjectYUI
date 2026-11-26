import { useState } from 'react';
import { calculateSafeLine, calculateMSE, GRADING_SCALE } from '../../logic/grading';
import { Plus, Trash2, Award, ShieldAlert, Sparkles, BookOpen, FlaskConical, Info, ToggleLeft, ToggleRight } from 'lucide-react';

let _asgCounter = 2000;
const generateSafeAsgId = () => `yui-asg-${_asgCounter++}`;

export default function BreachProtocol({ subjects }) {
  const [selectedSubId, setSelectedSubId] = useState(subjects[0]?.id || 'bsc12');
  const [targetPoints, setTargetPoints] = useState(9); // Default A+ (9 points)

  // MSE Inputs & Mode
  const [mse1, setMse1] = useState('');
  const [mse2, setMse2] = useState('');
  const [mseMode, setMseMode] = useState('AVERAGE'); // 'AVERAGE' | 'MSE1_ONLY' | 'MSE2_ONLY'

  // ISA Inputs: Dynamic assignments or Manual
  const [useManualISA, setUseManualISA] = useState(false);
  const [manualISA, setManualISA] = useState('');
  const [assignments, setAssignments] = useState([
    { id: 'asg-init-1', title: 'Tutorial / Quiz 1', obtained: 9, total: 10 },
    { id: 'asg-init-2', title: 'Tutorial / Quiz 2', obtained: 8.5, total: 10 }
  ]);
  const [newAsg, setNewAsg] = useState({ title: '', obtained: '', total: '' });

  const sub = subjects.find(s => s.id === selectedSubId) || subjects[0];
  const maxISA = sub.maxISA || (sub.maxMarks - sub.maxESE - sub.maxMSE);
  const maxMSE = sub.maxMSE || 0;
  const isLab = sub.type === 'LAB';

  // Calculate effective MSE
  const effectiveMSE = calculateMSE(mse1, mse2, mseMode, maxMSE);

  // Calculate effective ISA
  let effectiveISA;
  if (useManualISA) {
    effectiveISA = Math.min(Math.max(0, Number(manualISA) || 0), maxISA);
  } else {
    const totalMax = assignments.reduce((acc, curr) => acc + curr.total, 0);
    const totalObt = assignments.reduce((acc, curr) => acc + curr.obtained, 0);
    effectiveISA = totalMax === 0 ? 0 : Number(((totalObt / totalMax) * maxISA).toFixed(2));
  }

  // Calculate Safe Line for ESE
  const safeLineResult = calculateSafeLine(
    targetPoints,
    effectiveISA,
    effectiveMSE,
    sub.maxMarks,
    sub.maxESE
  );

  const minPassingESE = Math.ceil(0.40 * sub.maxESE);
  const minPassingTotal = Math.ceil(0.40 * sub.maxMarks);
  const currentPreExam = Number((effectiveISA + effectiveMSE).toFixed(2));
  const selectedGrade = GRADING_SCALE.find(g => g.points === targetPoints);

  const addAssignment = () => {
    const obt = Number(newAsg.obtained);
    const tot = Number(newAsg.total);
    if (!isNaN(obt) && !isNaN(tot) && tot > 0) {
      setAssignments([
        ...assignments,
        {
          id: generateSafeAsgId(),
          title: newAsg.title.trim() || `Activity ${assignments.length + 1}`,
          obtained: Math.min(obt, tot),
          total: tot
        }
      ]);
      setNewAsg({ title: '', obtained: '', total: '' });
    }
  };

  const removeAssignment = (id) => {
    setAssignments(assignments.filter(a => a.id !== id));
  };

  const handleSubjectChange = (newId) => {
    setSelectedSubId(newId);
    setMse1('');
    setMse2('');
    setManualISA('');
  };

  return (
    <div className="space-y-8 animate-fade-in font-mono">
      {/* SECTION HEADER */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-sao-border pb-4">
        <div>
          <h2 className="text-3xl font-bold font-orbitron text-sao-purple tracking-wide">
            BREACH PROTOCOL: CGPA
          </h2>
          <p className="text-xs text-sao-text/60 mt-1">
            Exam Safe-Line Predictor & Absolute Grade Forecaster • Minimum 40% Floor Enforcement
          </p>
        </div>

        {/* Selected Subject Banner */}
        <div className="flex items-center gap-2 bg-sao-surface px-4 py-2 rounded-lg border border-sao-border">
          {isLab ? <FlaskConical size={16} className="text-sao-purple" /> : <BookOpen size={16} className="text-sao-blue" />}
          <span className="text-xs font-bold text-white font-orbitron">{sub.code}</span>
          <span className="text-xs text-sao-text/60">• Max: {sub.maxMarks} M</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* LEFT COLUMN: TARGET SELECTION & MSE / ISA CONTROLS (7 Cols) */}
        <div className="lg:col-span-7 space-y-6">
          
          {/* 1. NODE & TARGET GRADE SELECTION */}
          <div className="sao-panel p-6 border-t-2 border-sao-purple space-y-4">
            <h3 className="text-base font-bold font-orbitron text-sao-purple flex items-center gap-2 border-b border-sao-border pb-2">
              <Award size={18} />
              TARGET CONFIGURATION
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs text-sao-text/60 block mb-1">SELECT SUBJECT NODE</label>
                <select
                  value={selectedSubId}
                  onChange={(e) => handleSubjectChange(e.target.value)}
                  className="w-full bg-sao-bg border border-sao-border rounded-lg p-2.5 text-xs text-sao-text focus:outline-none focus:border-sao-purple"
                >
                  <optgroup label="Theory Components (T)">
                    {subjects.filter(s => s.type === 'THEORY').map(s => (
                      <option key={s.id} value={s.id}>{s.code}: {s.name} (Max {s.maxMarks} M)</option>
                    ))}
                  </optgroup>
                  <optgroup label="Practical Lab Components (P)">
                    {subjects.filter(s => s.type === 'LAB').map(s => (
                      <option key={s.id} value={s.id}>{s.code}: {s.name} (Max {s.maxMarks} M)</option>
                    ))}
                  </optgroup>
                </select>
              </div>

              <div>
                <label className="text-xs text-sao-text/60 block mb-1">TARGET ABSOLUTE GRADE</label>
                <select
                  value={targetPoints}
                  onChange={(e) => setTargetPoints(Number(e.target.value))}
                  className="w-full bg-sao-bg border border-sao-border rounded-lg p-2.5 text-xs text-sao-text focus:outline-none focus:border-sao-purple"
                >
                  {GRADING_SCALE.map(g => (
                    <option key={g.points} value={g.points}>
                      Grade {g.grade} ({g.points} Pts) • {g.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* AAP Intel Assessment Notes for Selected Subject */}
            <div className="bg-sao-bg/60 p-3 rounded-lg border border-sao-border/50 text-xs">
              <div className="flex items-center gap-1.5 text-sao-peach font-bold mb-1">
                <Info size={13} />
                <span>SUBJECT AAP ASSESSMENT SCHEME</span>
              </div>
              <p className="text-sao-text/80 text-[11px] leading-relaxed">
                {sub.aap?.assessmentNotes || 'No custom evaluation scheme recorded.'}
              </p>
              <div className="flex gap-4 mt-2 text-[10px] text-sao-text/50">
                <span>Split: ISA {sub.maxISA} M</span>
                <span>MSE {sub.maxMSE} M</span>
                <span>ESE {sub.maxESE} M</span>
                <span>Passing Floor: 40% ESE ({minPassingESE} M)</span>
              </div>
            </div>
          </div>

          {/* 2. MSE AVERAGING ENGINE */}
          <div className="sao-panel p-6 border-t-2 border-sao-peach space-y-4">
            <div className="flex justify-between items-center border-b border-sao-border pb-2">
              <h3 className="text-base font-bold font-orbitron text-sao-peach flex items-center gap-2">
                <Sparkles size={18} />
                MID-SEMESTER EVALUATION (MSE)
              </h3>
              <span className="text-xs text-sao-peach font-bold">
                Max: {maxMSE} Marks
              </span>
            </div>

            {maxMSE === 0 ? (
              <div className="p-4 rounded-lg bg-sao-bg/60 border border-sao-border/50 text-center">
                <span className="text-xs text-sao-text/60">
                  [LAB COMPONENT] No MSE scheduled for this course. Score is determined entirely by ISA (25 M) and ESE Practical (25 M).
                </span>
              </div>
            ) : (
              <div className="space-y-4">
                {/* Mode Selector Toggle */}
                <div className="flex items-center justify-between text-xs">
                  <span className="text-sao-text/60">Calculation Mode:</span>
                  <div className="flex gap-1 bg-sao-bg p-1 rounded-lg border border-sao-border">
                    <button
                      onClick={() => setMseMode('AVERAGE')}
                      className={`px-2.5 py-1 rounded text-[11px] font-bold transition-all ${
                        mseMode === 'AVERAGE'
                          ? 'bg-sao-peach text-sao-bg'
                          : 'text-sao-text/60 hover:text-white'
                      }`}
                    >
                      (MSE-1 + MSE-2) / 2
                    </button>
                    <button
                      onClick={() => setMseMode('MSE1_ONLY')}
                      className={`px-2.5 py-1 rounded text-[11px] font-bold transition-all ${
                        mseMode === 'MSE1_ONLY'
                          ? 'bg-sao-peach text-sao-bg'
                          : 'text-sao-text/60 hover:text-white'
                      }`}
                    >
                      MSE-1 Only
                    </button>
                    <button
                      onClick={() => setMseMode('MSE2_ONLY')}
                      className={`px-2.5 py-1 rounded text-[11px] font-bold transition-all ${
                        mseMode === 'MSE2_ONLY'
                          ? 'bg-sao-peach text-sao-bg'
                          : 'text-sao-text/60 hover:text-white'
                      }`}
                    >
                      MSE-2 Only
                    </button>
                  </div>
                </div>

                {/* MSE-1 and MSE-2 Number Inputs */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-sao-bg/50 p-3 rounded-lg border border-sao-border/50">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-sao-text/70">MSE-1 Score</span>
                      <span className="text-[10px] text-sao-text/40">Max {maxMSE}</span>
                    </div>
                    <input
                      type="number"
                      step="0.5"
                      min="0"
                      max={maxMSE}
                      placeholder="e.g. 17"
                      value={mse1}
                      onChange={(e) => setMse1(e.target.value)}
                      className="w-full bg-sao-surface border border-sao-border rounded p-2 text-white text-sm font-bold focus:outline-none focus:border-sao-peach"
                    />
                  </div>

                  <div className="bg-sao-bg/50 p-3 rounded-lg border border-sao-border/50">
                    <div className="flex justify-between items-center mb-1">
                      <span className="text-xs text-sao-text/70">MSE-2 Score</span>
                      <span className="text-[10px] text-sao-text/40">Max {maxMSE}</span>
                    </div>
                    <input
                      type="number"
                      step="0.5"
                      min="0"
                      max={maxMSE}
                      placeholder="e.g. 18"
                      value={mse2}
                      onChange={(e) => setMse2(e.target.value)}
                      className="w-full bg-sao-surface border border-sao-border rounded p-2 text-white text-sm font-bold focus:outline-none focus:border-sao-peach"
                    />
                  </div>
                </div>

                {/* Effective Calculated MSE Output */}
                <div className="flex justify-between items-center bg-sao-bg/70 px-4 py-2.5 rounded-lg border border-sao-peach/30 text-xs">
                  <span className="text-sao-text/70">Effective MSE Component:</span>
                  <span className="text-sm font-bold text-sao-peach font-orbitron">
                    {effectiveMSE} <span className="text-xs text-sao-text/40">/ {maxMSE} M</span>
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* 3. ISA AGGREGATOR & DYNAMIC ASSIGNMENTS */}
          <div className="sao-panel p-6 border-t-2 border-sao-blue space-y-4">
            <div className="flex justify-between items-center border-b border-sao-border pb-2">
              <div className="flex items-center gap-2">
                <BookOpen size={18} className="text-sao-blue" />
                <h3 className="text-base font-bold font-orbitron text-sao-blue">
                  IN-SEMESTER ASSESSMENT (ISA)
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setUseManualISA(!useManualISA)}
                  className="text-[11px] text-sao-text/60 hover:text-sao-blue flex items-center gap-1 transition-colors"
                >
                  {useManualISA ? <ToggleRight size={18} className="text-sao-blue" /> : <ToggleLeft size={18} />}
                  <span>Direct Override</span>
                </button>
                <span className="text-xs font-bold text-sao-mint font-orbitron">
                  {effectiveISA} / {maxISA} M
                </span>
              </div>
            </div>

            {useManualISA ? (
              <div className="bg-sao-bg/50 p-4 rounded-lg border border-sao-border/50 space-y-2">
                <label className="text-xs text-sao-text/70 block">Direct ISA Score (Out of {maxISA})</label>
                <input
                  type="number"
                  step="0.5"
                  min="0"
                  max={maxISA}
                  value={manualISA}
                  onChange={(e) => setManualISA(e.target.value)}
                  placeholder={`Enter 0 - ${maxISA}`}
                  className="w-full bg-sao-surface border border-sao-border rounded-lg p-2.5 text-white text-sm font-bold focus:outline-none focus:border-sao-blue"
                />
              </div>
            ) : (
              <div className="space-y-3">
                {/* Assignment List */}
                <div className="space-y-2 max-h-40 overflow-y-auto pr-1 custom-scrollbar">
                  {assignments.map((asg, idx) => (
                    <div
                      key={asg.id}
                      className="flex justify-between items-center bg-sao-bg/60 px-3 py-2 rounded-lg border border-sao-border/40 text-xs"
                    >
                      <span className="text-sao-text/80 truncate max-w-[180px]">
                        {idx + 1}. {asg.title}
                      </span>
                      <div className="flex items-center gap-3">
                        <span className="text-white font-bold">{asg.obtained} / {asg.total}</span>
                        <button
                          onClick={() => removeAssignment(asg.id)}
                          className="text-sao-text/30 hover:text-sao-pink transition-colors"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>
                  ))}
                  {assignments.length === 0 && (
                    <p className="text-xs text-sao-text/40 text-center py-2">
                      No assignments logged. Add tasks or switch to direct override.
                    </p>
                  )}
                </div>

                {/* Add New Assignment Inline */}
                <div className="grid grid-cols-12 gap-2 pt-1">
                  <input
                    type="text"
                    placeholder="Activity Title"
                    value={newAsg.title}
                    onChange={(e) => setNewAsg({ ...newAsg, title: e.target.value })}
                    className="col-span-5 bg-sao-bg border border-sao-border rounded-lg px-2.5 py-1.5 text-xs text-white focus:outline-none focus:border-sao-blue"
                  />
                  <input
                    type="number"
                    step="0.5"
                    placeholder="Obtained"
                    value={newAsg.obtained}
                    onChange={(e) => setNewAsg({ ...newAsg, obtained: e.target.value })}
                    className="col-span-3 bg-sao-bg border border-sao-border rounded-lg px-2 py-1.5 text-xs text-center text-white focus:outline-none focus:border-sao-blue"
                  />
                  <input
                    type="number"
                    step="0.5"
                    placeholder="Total"
                    value={newAsg.total}
                    onChange={(e) => setNewAsg({ ...newAsg, total: e.target.value })}
                    className="col-span-2 bg-sao-bg border border-sao-border rounded-lg px-2 py-1.5 text-xs text-center text-white focus:outline-none focus:border-sao-blue"
                  />
                  <button
                    onClick={addAssignment}
                    className="col-span-2 bg-sao-blue/20 border border-sao-blue text-sao-blue hover:bg-sao-blue hover:text-sao-bg transition-colors rounded-lg flex items-center justify-center"
                    title="Add Assignment"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* RIGHT COLUMN: SAFE-LINE RESULT & HUD METRICS (5 Cols) */}
        <div className="lg:col-span-5 space-y-6 flex flex-col">
          
          {/* MAIN RADAR PANEL: REQUIRED ESE OVERRIDE */}
          <div className="sao-panel p-6 border-t-2 border-sao-purple flex-1 flex flex-col justify-between items-center text-center relative overflow-hidden min-h-[380px]">
            {/* Ambient Background Box */}
            <div className="absolute inset-0 bg-sao-purple/5 border border-sao-purple/20 m-3 rounded-xl pointer-events-none" />

            {/* Header */}
            <div className="relative z-10 pt-2">
              <span className="text-[11px] text-sao-text/50 font-mono tracking-widest block uppercase">
                REQUIRED ESE MARKS
              </span>
              <p className="text-xs text-sao-purple mt-0.5">
                Target: {selectedGrade?.grade} ({selectedGrade?.points} Pts • {selectedGrade?.minPercent}%+)
              </p>
            </div>

            {/* Giant Metric Display */}
            <div className="relative z-10 my-4">
              <div className={`text-7xl font-bold font-orbitron tracking-tight ${
                safeLineResult.status === 'EXCEEDS_MAX' || safeLineResult.status === 'UNATTAINABLE_PASS'
                  ? 'text-red-500 drop-shadow-[0_0_20px_rgba(239,68,68,0.6)]'
                  : 'text-sao-purple drop-shadow-[0_0_20px_rgba(216,180,254,0.5)]'
              }`}>
                {safeLineResult.requiredESE}
              </div>
              <p className="text-xs text-sao-text/50 font-mono mt-2">
                Out of <span className="text-white font-bold">{sub.maxESE} Marks Max</span>
              </p>
            </div>

            {/* Status & Messages */}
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

              {/* Course Score Projection Breakdown */}
              <div className="bg-sao-bg/70 p-3 rounded-lg border border-sao-border/50 text-left space-y-1.5 text-[11px]">
                <div className="flex justify-between">
                  <span className="text-sao-text/60">Current In-Sem Base (ISA + MSE):</span>
                  <span className="font-bold text-white">{currentPreExam} M</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sao-text/60">ESE 40% Mandatory Passing Floor:</span>
                  <span className="font-bold text-sao-purple">{minPassingESE} / {sub.maxESE} M</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sao-text/60">Overall Course 40% Floor:</span>
                  <span className="font-bold text-sao-peach">{minPassingTotal} / {sub.maxMarks} M</span>
                </div>
                {typeof safeLineResult.requiredESE === 'number' && (
                  <div className="flex justify-between pt-1 border-t border-sao-border/50 text-xs">
                    <span className="text-sao-text">Projected Total Score:</span>
                    <span className="font-bold text-sao-mint font-orbitron">
                      {Math.min(sub.maxMarks, currentPreExam + safeLineResult.requiredESE)} / {sub.maxMarks} M
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
