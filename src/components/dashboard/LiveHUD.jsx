import { useState, useEffect } from 'react';
import {
  MapPin,
  User,
  ShieldAlert,
  FileText,
  Plus,
  Download,
  Upload,
  FlaskConical,
  BookOpen,
  Clock,
  Target,
  Award
} from 'lucide-react';
import {
  calculateSafeLine,
  calculateMSE,
  calculateISA,
  calculateProjectedSGPA,
  calculateRealisticTargets,
  GRADING_SCALE
} from '../../logic/grading';

let _taskIdCounter = 5000;
const generateSafeId = () => `yui-task-${_taskIdCounter++}`;

export default function LiveHUD({ store }) {
  const [time, setTime] = useState(new Date());
  const [terminalText, setTerminalText] = useState('');
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', due: '', type: 'SIDE' });
  const [doBlockInput, setDoBlockInput] = useState({ activeId: null, text: '' });
  const fullText = ">> PROJECT YUI v2.1 ONLINE... TARGET LOCK ENGAGED... MONITORING ALL NODES...";

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    let i = 0;
    const typeWriter = setInterval(() => {
      setTerminalText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(typeWriter);
    }, 35);
    return () => {
      clearInterval(timer);
      clearInterval(typeWriter);
    };
  }, []);

  const today = time.toLocaleDateString('en-US', { weekday: 'long' });
  const isWeekend = today === 'Saturday' || today === 'Sunday';
  const todaysClasses = store.timetable[today] || [];

  // Live Projected Target SGPA
  const projectedSGPA = calculateProjectedSGPA(store.subjects);

  const handleSaveTask = () => {
    if (newTask.title.trim()) {
      store.setQuests([
        ...store.quests,
        {
          id: generateSafeId(),
          type: newTask.type || 'SIDE',
          title: newTask.title.trim(),
          due: newTask.due || '',
          status: 'ACTIVE'
        }
      ]);
      setNewTask({ title: '', due: '', type: 'SIDE' });
      setShowTaskForm(false);
      store.addToast("Quest Scheduled");
    }
  };

  const handleAllocateDO = () => {
    if (doBlockInput.text.trim()) {
      store.setQuests([
        ...store.quests,
        {
          id: generateSafeId(),
          type: 'DO_BLOCK',
          title: doBlockInput.text.trim(),
          due: new Date().toISOString().slice(0, 10),
          status: 'ACTIVE'
        }
      ]);
      setDoBlockInput({ activeId: null, text: '' });
      store.addToast("DO Block Allocated");
    }
  };

  const getCountdown = (targetDate) => {
    const diff = new Date(targetDate) - time;
    if (diff <= 0) return "RESOLVED / IN PROGRESS";
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / 1000 / 60) % 60);
    const s = Math.floor((diff / 1000) % 60);
    return `${d}d ${h}h ${m}m ${s}s`;
  };

  return (
    <div className="space-y-8 font-mono">
      {/* UPPER DASHBOARD: TODAY PROTOCOL TIMETABLE & SIDEBAR METRICS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* LEFT 2 COLUMNS: TODAY PROTOCOL TIMETABLE */}
        <div className="sao-panel p-4 sm:p-6 lg:col-span-2 flex flex-col justify-between relative overflow-hidden">
          {/* Top-Right Backup / Restore Controls */}
          <div className="absolute top-0 right-0 p-4 flex items-center gap-3">
            <button
              onClick={store.exportData}
              title="Export JSON System Backup"
              className="text-sao-text/50 hover:text-sao-mint transition-colors p-1"
            >
              <Download size={18} />
            </button>
            <label
              title="Restore JSON Backup"
              className="text-sao-text/50 hover:text-sao-peach cursor-pointer transition-colors p-1"
            >
              <Upload size={18} />
              <input
                type="file"
                className="hidden"
                accept=".json"
                onChange={store.importData}
              />
            </label>
          </div>

          <div>
            <div className="flex items-center gap-2 mb-1">
              <Clock size={20} className="text-sao-blue" />
              <h2 className="text-2xl font-bold font-orbitron text-sao-blue uppercase tracking-wide">
                {today} PROTOCOL
              </h2>
            </div>
            <p className="font-mono text-sao-mint text-xs h-5">
              {terminalText}
              <span className="animate-pulse">_</span>
            </p>
          </div>

          {/* Schedule List */}
          <div className="mt-6 space-y-3">
            {isWeekend ? (
              <div className="border border-sao-border p-5 rounded-xl bg-sao-bg/60 text-center">
                <span className="text-sao-purple font-mono font-bold">
                  WEEKEND BYPASS ENGAGED • ALL LECTURE LOOPS SUSPENDED
                </span>
              </div>
            ) : todaysClasses.map((cls, idx) => {
              if (cls.isFree) {
                return (
                  <div
                    key={idx}
                    className="p-3.5 rounded-lg border border-dashed border-sao-peach/60 bg-sao-peach/5 space-y-2"
                  >
                    <div className="flex justify-between items-center">
                      <span className="font-bold text-sm text-sao-text flex items-center gap-2">
                        <span className="text-sao-peach">{cls.name}</span>
                        {doBlockInput.activeId !== cls.id && (
                          <button
                            onClick={() => setDoBlockInput({ activeId: cls.id, text: '' })}
                            className="text-[11px] bg-sao-peach/20 text-sao-peach px-2.5 py-0.5 rounded hover:bg-sao-peach hover:text-sao-bg transition-colors font-bold"
                          >
                            ALLOCATE OBJECTIVE
                          </button>
                        )}
                      </span>
                      <span className="font-mono text-xs text-sao-text/60">{cls.time}</span>
                    </div>

                    {doBlockInput.activeId === cls.id && (
                      <div className="mt-2 flex gap-2">
                        <input
                          type="text"
                          placeholder="Specify DO objective (e.g. Maths Tutorial 3, LeetCode Trees)..."
                          className="flex-1 bg-sao-bg border border-sao-border rounded px-3 py-1.5 text-xs text-sao-text focus:outline-none focus:border-sao-peach"
                          value={doBlockInput.text}
                          onChange={(e) => setDoBlockInput({ ...doBlockInput, text: e.target.value })}
                          autoFocus
                        />
                        <button
                          onClick={handleAllocateDO}
                          className="bg-sao-peach text-sao-bg font-bold px-3 py-1 rounded text-xs hover:bg-sao-peach/80 transition-colors"
                        >
                          LOCK
                        </button>
                        <button
                          onClick={() => setDoBlockInput({ activeId: null, text: '' })}
                          className="bg-sao-bg border border-sao-border text-sao-text/50 px-2 py-1 rounded text-xs hover:text-sao-pink"
                        >
                          ✕
                        </button>
                      </div>
                    )}
                  </div>
                );
              }

              if (cls.type === 'LAB_SLOT') {
                return (
                  <div
                    key={idx}
                    className="p-3.5 rounded-lg bg-sao-bg/60 border border-sao-purple/40 space-y-1.5"
                  >
                    <div className="flex justify-between items-start">
                      <div className="flex items-center gap-2">
                        <FlaskConical size={15} className="text-sao-purple" />
                        <span className="font-bold text-sm text-sao-text">{cls.name}</span>
                      </div>
                      <span className="text-xs text-sao-purple font-bold">{cls.time}</span>
                    </div>
                    <div className="text-[11px] text-sao-text/60 flex flex-wrap gap-x-4 gap-y-1">
                      <span className="flex items-center gap-1">
                        <MapPin size={12} className="text-sao-purple" /> {cls.room}
                      </span>
                      <span className="flex items-center gap-1">
                        <User size={12} className="text-sao-peach" /> {cls.prof}
                      </span>
                    </div>
                  </div>
                );
              }

              return (
                <div
                  key={idx}
                  className="p-3.5 rounded-lg bg-sao-bg/60 border border-sao-border/60"
                >
                  <div className="flex justify-between items-start">
                    <span className="font-bold text-sm text-sao-text flex items-center gap-2">
                      {cls.type === 'LAB' ? (
                        <FlaskConical size={15} className="text-sao-purple" />
                      ) : (
                        <BookOpen size={15} className="text-sao-blue" />
                      )}
                      {cls.name}
                    </span>
                    <span className="font-mono text-xs text-sao-text/60">{cls.time}</span>
                  </div>
                  <div className="flex gap-4 text-xs text-sao-text/70 mt-1.5">
                    <span className="flex items-center gap-1">
                      <MapPin size={12} className="text-sao-purple" /> {cls.room}
                    </span>
                    <span className="flex items-center gap-1">
                      <User size={12} className="text-sao-peach" /> {cls.prof}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* RIGHT COLUMN: COUNTDOWN ENGINE & QUEST LOG */}
        <div className="space-y-6">
          
          {/* COUNTDOWN ENGINE */}
          <div className="sao-panel p-6 border-t-2 border-sao-pink space-y-4">
            <h2 className="text-lg font-bold font-orbitron text-white flex items-center gap-2 border-b border-sao-border pb-2">
              <ShieldAlert size={18} className="text-sao-pink animate-pulse" />
              COUNTDOWN ENGINE
            </h2>
            <div className="space-y-3 text-xs">
              <div className="flex justify-between items-center border-b border-sao-border/50 pb-2">
                <span className="text-sao-text/80">MSE-2 (Maths-I)</span>
                <span className="text-sao-peach font-bold font-mono">
                  {getCountdown('2026-11-28T11:15:00')}
                </span>
              </div>
              <div className="flex justify-between items-center border-b border-sao-border/50 pb-2">
                <span className="text-sao-text/80">Practical Exams (Lab)</span>
                <span className="text-sao-purple font-bold font-mono">
                  {getCountdown('2026-12-07T09:00:00')}
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sao-text/80">ESE Finals (Theory)</span>
                <span className="text-sao-pink font-bold font-mono">
                  {getCountdown('2026-12-16T09:00:00')}
                </span>
              </div>
            </div>
          </div>

          {/* QUEST LOG */}
          <div className="sao-panel p-6 border-t-2 border-sao-blue space-y-3">
            <div className="flex justify-between items-center border-b border-sao-border pb-2">
              <h2 className="text-lg font-bold font-orbitron text-sao-blue flex items-center gap-2">
                <FileText size={18} />
                ACTIVE QUESTS ({store.quests.length})
              </h2>
            </div>

            <div className="space-y-2 max-h-48 overflow-y-auto pr-1 custom-scrollbar">
              {store.quests.map((q) => (
                <div
                  key={q.id}
                  className="flex flex-col bg-sao-bg/60 p-2.5 rounded-lg border-l-2 border-sao-mint group text-xs"
                >
                  <div className="flex justify-between items-start">
                    <div>
                      <span className="text-[9px] bg-sao-surface border border-sao-border px-1.5 py-0.5 rounded text-white font-mono">
                        {q.type}
                      </span>
                      <p className="text-xs text-white font-bold mt-1">{q.title}</p>
                      {q.due && (
                        <p className="text-[10px] text-sao-text/50 font-mono mt-0.5">DUE: {q.due}</p>
                      )}
                    </div>
                    <button
                      onClick={() => store.setQuests(store.quests.filter((item) => item.id !== q.id))}
                      className="opacity-60 group-hover:opacity-100 text-[10px] bg-sao-surface border border-sao-border px-2 py-0.5 rounded text-sao-mint hover:bg-sao-mint hover:text-sao-bg transition-all font-bold"
                    >
                      RESOLVE
                    </button>
                  </div>
                </div>
              ))}

              {showTaskForm ? (
                <div className="bg-sao-bg/90 p-3 rounded-lg border border-sao-border space-y-2 mt-2">
                  <input
                    placeholder="Quest Title (e.g. EM Tutorial 4)"
                    className="w-full bg-transparent text-xs text-sao-text border-b border-sao-border pb-1 outline-none focus:border-sao-blue"
                    value={newTask.title}
                    onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                    autoFocus
                  />
                  <div className="grid grid-cols-2 gap-2">
                    <select
                      value={newTask.type}
                      onChange={(e) => setNewTask({ ...newTask, type: e.target.value })}
                      className="bg-sao-surface border border-sao-border text-[11px] text-sao-text rounded px-2 py-1 outline-none focus:border-sao-blue"
                    >
                      <option value="MAIN">MAIN QUEST</option>
                      <option value="SIDE">SIDE QUEST</option>
                      <option value="PRACTICAL">PRACTICAL</option>
                      <option value="EXAM">EXAM PREP</option>
                    </select>
                    <input
                      type="date"
                      className="bg-sao-surface border border-sao-border text-[11px] text-sao-text/80 rounded px-2 py-1 outline-none focus:border-sao-blue"
                      value={newTask.due}
                      onChange={(e) => setNewTask({ ...newTask, due: e.target.value })}
                    />
                  </div>
                  <div className="flex gap-2 pt-1">
                    <button
                      onClick={handleSaveTask}
                      className="flex-1 bg-sao-blue/20 text-sao-blue border border-sao-blue py-1 rounded text-xs font-bold hover:bg-sao-blue hover:text-sao-bg transition-colors"
                    >
                      SAVE
                    </button>
                    <button
                      onClick={() => setShowTaskForm(false)}
                      className="flex-1 bg-sao-surface border border-sao-border text-sao-text/50 py-1 rounded text-xs hover:text-sao-pink transition-colors"
                    >
                      CANCEL
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setShowTaskForm(true)}
                  className="w-full mt-2 py-2 border border-dashed border-sao-border text-sao-text/60 hover:text-sao-peach hover:border-sao-peach transition-colors text-xs rounded-lg flex items-center justify-center gap-1.5"
                >
                  <Plus size={14} /> NEW QUEST OBJECTIVE
                </button>
              )}
            </div>
          </div>

        </div>
      </div>

      {/* LOWER DASHBOARD: TARGET LOCK - ESE SAFE-LINE MATRIX */}
      <div className="sao-panel p-4 sm:p-6 border-t-2 border-sao-purple space-y-5">
        {/* Header with Overall Target SGPA Badge */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-sao-border pb-3">
          <div>
            <div className="flex items-center gap-2">
              <Target size={20} className="text-sao-purple" />
              <h3 className="text-xl font-bold font-orbitron text-white tracking-wide">
                TARGET LOCK: ESE SAFE-LINE MATRIX
              </h3>
            </div>
            <p className="text-xs text-sao-text/60 mt-0.5">
              Live Academic Forecast • In-Sem Standing vs. Exact Required ESE Marks
            </p>
          </div>

          <div className="flex items-center gap-2 bg-sao-bg/80 px-4 py-2 rounded-xl border border-sao-purple/50">
            <Award size={18} className="text-sao-purple" />
            <div>
              <span className="text-[10px] text-sao-text/50 uppercase block">TARGET SGPA</span>
              <div className="flex items-baseline gap-1">
                <span className="text-lg font-bold font-orbitron text-sao-purple">
                  {projectedSGPA.toFixed(2)}
                </span>
                <span className="text-[11px] text-sao-text/40">/ 10.00</span>
              </div>
            </div>
          </div>
        </div>

        {/* Matrix Grid of Theory Subject Nodes (Labs excluded from target scores) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 2xl:grid-cols-3 gap-4">
          {store.subjects.filter(s => s.type !== 'LAB').map((sub) => {
            const maxISA = sub.config?.maxISA ?? sub.maxISA ?? 15;
            const maxMSE = sub.config?.maxMSE ?? sub.maxMSE ?? 20;
            const maxESE = sub.config?.maxESE ?? sub.maxESE ?? 40;
            const maxMarks = sub.config?.maxMarks ?? sub.maxMarks ?? 75;
            const mseMode = sub.config?.mseMode ?? 'AVERAGE';
            const isaRule = sub.config?.isaRule ?? (sub.id === 'bsc12' ? 'BEST_10_OF_11' : 'ALL');
            const targetPoints = typeof sub.targetPoints === 'number' ? sub.targetPoints : 9;

            const effectiveMSE = calculateMSE(sub.marks?.mse1, sub.marks?.mse2, mseMode, maxMSE);
            const effectiveISA = calculateISA(sub.marks?.assignments, maxISA, isaRule);
            const currentStanding = Number((effectiveISA + effectiveMSE).toFixed(1));
            const internalMax = maxISA + maxMSE;
            const internalPercent = internalMax > 0 ? Math.min(100, Math.round((currentStanding / internalMax) * 100)) : 0;

            const safeLine = calculateSafeLine(targetPoints, effectiveISA, effectiveMSE, maxMarks, maxESE);
            const currentGrade = GRADING_SCALE.find(g => g.points === targetPoints);

            // Styling for required ESE
            const isUnreachable = safeLine.status === 'EXCEEDS_MAX' || safeLine.status === 'UNATTAINABLE_PASS';
            const isHighRequirement = typeof safeLine.requiredESE === 'number' && (safeLine.requiredESE / maxESE) >= 0.85;

            return (
              <div
                key={sub.id}
                className={`p-4 rounded-xl bg-sao-bg/70 border ${sub.border} flex flex-col justify-between space-y-3 transition-all hover:border-sao-blue/80 min-w-0 relative`}
              >
                <div className="min-w-0">
                  {/* Top Row: Code, Component Type & Target Pill Dropdown */}
                  <div className="flex flex-wrap sm:flex-nowrap justify-between items-start gap-2 min-w-0">
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-xs font-bold text-white font-mono">{sub.code}</span>
                        <span className="text-[9px] px-1.5 py-0.2 rounded font-mono bg-sao-mint/15 text-sao-mint border border-sao-mint/30 shrink-0">
                          THEORY
                        </span>
                        <span className="text-[10px] text-sao-text/40 font-mono shrink-0">
                          {sub.credits ?? 2}Cr
                        </span>
                      </div>
                      <h4 className="text-xs font-bold text-sao-text/90 mt-0.5 truncate" title={sub.name}>
                        {sub.name}
                      </h4>
                    </div>

                    {/* Inline Target Grade Selector Pill */}
                    <div className="flex items-center gap-1 shrink-0 self-start">
                      <select
                        aria-label={`Target grade for ${sub.code}`}
                        value={targetPoints}
                        onChange={(e) => store.updateSubjectTarget(sub.id, Number(e.target.value))}
                        title="Tweak target grade for this node"
                        className="bg-sao-surface border border-sao-border rounded px-2 py-0.5 text-[11px] font-bold text-sao-blue focus:outline-none focus:border-sao-blue cursor-pointer shrink-0 max-w-[95px] sm:max-w-[105px]"
                      >
                        {GRADING_SCALE.map(g => (
                          <option key={g.points} value={g.points}>
                            {g.grade} ({g.points}P)
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Internal Standing & Completion Bar */}
                  <div className="mt-3 space-y-1 text-[11px]">
                    <div className="flex justify-between text-sao-text/60">
                      <span>Internal Standing (ISA+MSE):</span>
                      <span className="font-bold text-white">
                        {currentStanding} <span className="text-sao-text/40">/ {internalMax} M</span>
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-sao-surface rounded-full overflow-hidden border border-sao-border/40">
                      <div
                        className="h-full bg-sao-blue transition-all duration-300"
                        style={{ width: `${internalPercent}%` }}
                      />
                    </div>
                  </div>

                  {/* Dual-Stage MSE-2 Status & ESE Strategy Indicator */}
                  {(() => {
                    const trajectory = calculateRealisticTargets(sub, targetPoints);
                    if (trajectory?.hasMSE2) {
                      if (trajectory.isMse2Completed) {
                        return (
                          <div className="mt-2.5 flex flex-wrap items-center justify-between gap-1 text-[11px] bg-sao-mint/10 border border-sao-mint/40 px-2.5 py-1.5 rounded-lg min-w-0">
                            <span className="text-sao-mint font-bold flex items-center gap-1">
                              ✓ MSE-2 LOCKED ({trajectory.recordedMse2}/{maxMSE})
                            </span>
                            <div className="flex items-center gap-1 font-bold shrink-0">
                              <span className="text-sao-text/60">ESE:</span>
                              <span className="text-sao-mint">{trajectory.eseSprint.requiredESE}/{maxESE} M</span>
                            </div>
                          </div>
                        );
                      }
                      return (
                        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-1 text-[11px] bg-sao-surface/70 px-2.5 py-1.5 rounded-lg border border-sao-border/50 min-w-0">
                          <span className="text-sao-text/60">Milestone:</span>
                          <div className="flex items-center gap-1 font-bold shrink-0">
                            <span className="text-sao-peach">MSE-2: {trajectory.scenarios.pace.targetMse2}/{maxMSE}</span>
                            <span className="text-sao-text/30">→</span>
                            <span className="text-sao-mint">ESE: {trajectory.scenarios.pace.requiredESE}/{maxESE}</span>
                          </div>
                        </div>
                      );
                    }
                    return null;
                  })()}
                </div>

                {/* Bottom Row: Required ESE Target */}
                <div className="pt-2 border-t border-sao-border/50 flex justify-between items-center text-xs">
                  <div className="text-[11px]">
                    <span className="text-sao-text/50 block">Target: {currentGrade?.grade}</span>
                    <span className="text-sao-text/70">Required ESE:</span>
                  </div>

                  <div>
                    {isUnreachable ? (
                      <span className="text-red-400 font-bold bg-red-500/20 px-2 py-0.5 rounded border border-red-500/50 text-[11px] animate-pulse">
                        UNREACHABLE
                      </span>
                    ) : (
                      <div className="text-right">
                        <span className={`text-base font-bold font-orbitron ${
                          isHighRequirement ? 'text-sao-peach' : 'text-sao-mint'
                        }`}>
                          {safeLine.requiredESE}
                        </span>
                        <span className="text-[10px] text-sao-text/50 ml-1">
                          / {maxESE} M
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
