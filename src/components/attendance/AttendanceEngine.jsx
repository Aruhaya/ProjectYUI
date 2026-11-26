import { useState } from 'react';
import { calculateAttendanceStatus } from '../../logic/store';
import { Check, X, Info, BookOpen, FlaskConical, MapPin, User, Clock, Sparkles } from 'lucide-react';

export default function AttendanceEngine({ store }) {
  const { subjects, updateAttendance, setDirectAttendance, timetable, holidays } = store;

  const [filterType, setFilterType] = useState('ALL'); // 'ALL' | 'THEORY' | 'LAB'
  const [activeAAPModal, setActiveAAPModal] = useState(null); // subject object or null
  const [extraClassSub, setExtraClassSub] = useState(subjects[0]?.id || 'bsc12');
  const [selectedLabBatch, setSelectedLabBatch] = useState({}); // { [slotId]: labSubjectId }

  const today = new Date();
  const dayName = today.toLocaleDateString('en-US', { weekday: 'long' });
  const todaysClasses = timetable[dayName] || [];

  // Check 30-day Holiday Matrix override (0-indexed)
  const dayIndex = today.getDate() - 1;
  const isHoliday = holidays.includes(dayIndex);

  // Filter subjects based on active tab
  const filteredSubjects = subjects.filter(sub => {
    if (filterType === 'THEORY') return sub.type === 'THEORY';
    if (filterType === 'LAB') return sub.type === 'LAB';
    return true;
  });

  // Calculate high level aggregated metrics
  const theorySubs = subjects.filter(s => s.type === 'THEORY');
  const labSubs = subjects.filter(s => s.type === 'LAB');

  const totalTheoryClasses = theorySubs.reduce((acc, curr) => acc + curr.total, 0);
  const attendedTheoryClasses = theorySubs.reduce((acc, curr) => acc + curr.attended, 0);
  const theoryPercent = totalTheoryClasses === 0 ? 100 : Math.round((attendedTheoryClasses / totalTheoryClasses) * 100);

  const totalLabClasses = labSubs.reduce((acc, curr) => acc + curr.total, 0);
  const attendedLabClasses = labSubs.reduce((acc, curr) => acc + curr.attended, 0);
  const labPercent = totalLabClasses === 0 ? 100 : Math.round((attendedLabClasses / totalLabClasses) * 100);

  const handleLabSlotAction = (slotId, defaultFirstLabId, attendedDelta, totalDelta) => {
    const targetId = selectedLabBatch[slotId] || defaultFirstLabId;
    if (targetId) {
      updateAttendance(targetId, attendedDelta, totalDelta);
    }
  };

  return (
    <div className="space-y-8 animate-fade-in font-mono">
      {/* HEADER & DUAL-COMPONENT HP OVERVIEW */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-sao-border pb-4">
        <div>
          <h2 className="text-3xl font-bold font-orbitron text-sao-blue tracking-wide">ATTENDANCE ENGINE</h2>
          <p className="text-xs text-sao-text/60 mt-1">Dual-Track Academic Matrix • VIT EXCS Semester I</p>
        </div>

        {/* Aggregate Stats */}
        <div className="flex flex-wrap gap-2 sm:gap-4">
          <div className="bg-sao-surface px-3 sm:px-4 py-2 rounded-lg border border-sao-mint/40">
            <span className="text-[10px] text-sao-text/60 block">THEORY TOTAL</span>
            <span className={`text-sm sm:text-base font-bold ${theoryPercent >= 75 ? 'text-sao-mint' : 'text-sao-pink'}`}>
              {attendedTheoryClasses}/{totalTheoryClasses} ({theoryPercent}%)
            </span>
          </div>
          <div className="bg-sao-surface px-3 sm:px-4 py-2 rounded-lg border border-sao-purple/40">
            <span className="text-[10px] text-sao-text/60 block">LAB TOTAL</span>
            <span className={`text-sm sm:text-base font-bold ${labPercent >= 75 ? 'text-sao-purple' : 'text-sao-pink'}`}>
              {attendedLabClasses}/{totalLabClasses} ({labPercent}%)
            </span>
          </div>
        </div>
      </div>

      {/* TOP CONTROLS: DAILY PROTOCOL & EXTRA CLASS */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* INPUT 1: Daily Protocol Prompt */}
        <div className="sao-panel p-6 lg:col-span-2 flex flex-col justify-between">
          <div>
            <div className="flex justify-between items-center mb-4 border-b border-sao-border pb-2">
              <h3 className="text-lg font-bold font-orbitron text-sao-text flex items-center gap-2">
                <Clock size={18} className="text-sao-blue" />
                DAILY PROTOCOL: {dayName.toUpperCase()}
              </h3>
              <span className="text-xs text-sao-text/50 font-mono">
                {isHoliday ? 'OVERRIDE PAUSED' : `${todaysClasses.length} SLOTS SCHEDULED`}
              </span>
            </div>

            {isHoliday ? (
              <div className="bg-sao-purple/15 border border-sao-purple p-4 rounded-xl text-center space-y-1">
                <p className="text-sao-purple font-bold text-sm tracking-wider font-orbitron">
                  [SYSTEM OVERRIDE] 30-DAY MATRIX HOLIDAY ENGAGED
                </p>
                <p className="text-xs text-sao-text/70">
                  Daily attendance prompts are suspended for Day {dayIndex + 1}. No classes will be flagged as missed.
                </p>
              </div>
            ) : todaysClasses.length === 0 ? (
              <div className="p-6 bg-sao-bg/50 rounded-xl border border-sao-border/50 text-center">
                <p className="text-sao-text/50 text-sm">NO LECTURES / LABS SCHEDULED TODAY.</p>
              </div>
            ) : (
              <div className="space-y-3">
                {todaysClasses.map((cls) => {
                  if (cls.isFree) {
                    return (
                      <div key={cls.id} className="p-3 rounded-lg border border-dashed border-sao-peach/40 bg-sao-peach/5 flex justify-between items-center text-xs">
                        <span className="text-sao-peach font-bold">{cls.name}</span>
                        <span className="text-sao-text/50">{cls.time}</span>
                      </div>
                    );
                  }

                  if (cls.isWellness) {
                    return (
                      <div key={cls.id} className="p-3 rounded-lg border border-sao-mint/30 bg-sao-mint/5 flex justify-between items-center text-xs">
                        <div>
                          <span className="text-sao-mint font-bold block">{cls.name}</span>
                          <span className="text-sao-text/50 text-[10px]">{cls.room} • Prof. {cls.prof}</span>
                        </div>
                        <span className="text-sao-mint/80">{cls.time}</span>
                      </div>
                    );
                  }

                  if (cls.type === 'LAB_SLOT' && cls.labOptions) {
                    const currentBatchChoice = selectedLabBatch[cls.id] || cls.labOptions[0].id;
                    return (
                      <div key={cls.id} className="p-3.5 rounded-lg bg-sao-bg/60 border border-sao-purple/40 space-y-2">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div>
                            <div className="flex items-center gap-2">
                              <FlaskConical size={14} className="text-sao-purple" />
                              <span className="font-bold text-sm text-sao-text">{cls.name}</span>
                            </div>
                            <span className="text-xs text-sao-text/50 block mt-0.5">
                              {cls.time} • {cls.room}
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <select
                              value={currentBatchChoice}
                              onChange={(e) => setSelectedLabBatch({ ...selectedLabBatch, [cls.id]: e.target.value })}
                              className="bg-sao-surface border border-sao-border rounded px-2 py-1 text-xs text-sao-purple focus:outline-none focus:border-sao-purple"
                            >
                              {cls.labOptions.map(opt => (
                                <option key={opt.id} value={opt.id}>{opt.name}</option>
                              ))}
                            </select>

                            <button
                              onClick={() => handleLabSlotAction(cls.id, cls.labOptions[0].id, 1, 1)}
                              title="Attended Lab (+1/+1)"
                              className="p-1.5 rounded bg-sao-surface border border-sao-mint/40 hover:bg-sao-mint/20 text-sao-mint transition-colors"
                            >
                              <Check size={15} />
                            </button>
                            <button
                              onClick={() => handleLabSlotAction(cls.id, cls.labOptions[0].id, 0, 1)}
                              title="Missed Lab (0/+1)"
                              className="p-1.5 rounded bg-sao-surface border border-sao-pink/40 hover:bg-sao-pink/20 text-sao-pink transition-colors"
                            >
                              <X size={15} />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  }

                  // Regular Theory or Lab with direct subjectId
                  return (
                    <div key={cls.id} className="flex justify-between items-center bg-sao-bg/60 p-3 rounded-lg border border-sao-border/60">
                      <div>
                        <div className="flex items-center gap-2">
                          {cls.type === 'LAB' ? (
                            <FlaskConical size={14} className="text-sao-purple" />
                          ) : (
                            <BookOpen size={14} className="text-sao-blue" />
                          )}
                          <span className="text-sm font-bold text-sao-text">{cls.name}</span>
                        </div>
                        <p className="text-xs text-sao-text/50 mt-0.5">{cls.time} • Room {cls.room} • Prof. {cls.prof}</p>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => updateAttendance(cls.subjectId, 1, 1)}
                          title="Attended (+1/+1)"
                          className="p-2 rounded bg-sao-surface border border-sao-border hover:border-sao-mint hover:bg-sao-mint/20 text-sao-mint transition-colors"
                        >
                          <Check size={16} />
                        </button>
                        <button
                          onClick={() => updateAttendance(cls.subjectId, 0, 1)}
                          title="Missed (0/+1)"
                          className="p-2 rounded bg-sao-surface border border-sao-border hover:border-sao-pink hover:bg-sao-pink/20 text-sao-pink transition-colors"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>

        {/* INPUT 2: Extra Class Logging */}
        <div className="sao-panel p-6 flex flex-col justify-between">
          <div>
            <h3 className="text-lg font-bold font-orbitron text-sao-text mb-4 border-b border-sao-border pb-2 flex items-center gap-2">
              <Sparkles size={18} className="text-sao-peach" />
              LOG EXTRA CLASS
            </h3>
            
            <p className="text-xs text-sao-text/60 mb-3">
              Record remedial sessions, Saturday makeup lectures, or extra lab practical slots:
            </p>

            <select
              className="w-full bg-sao-bg border border-sao-border text-sao-text p-2.5 rounded-lg text-xs font-mono focus:outline-none focus:border-sao-peach mb-4"
              value={extraClassSub}
              onChange={(e) => setExtraClassSub(e.target.value)}
            >
              <optgroup label="Theory Subjects (T)">
                {subjects.filter(s => s.type === 'THEORY').map(s => (
                  <option key={s.id} value={s.id}>
                    {s.code}: {s.name} ({s.attended}/{s.total})
                  </option>
                ))}
              </optgroup>
              <optgroup label="Practical Labs (P)">
                {subjects.filter(s => s.type === 'LAB').map(s => (
                  <option key={s.id} value={s.id}>
                    {s.code}: {s.name} ({s.attended}/{s.total})
                  </option>
                ))}
              </optgroup>
            </select>

            {/* Selected Subject Preview */}
            {(() => {
              const selected = subjects.find(s => s.id === extraClassSub);
              if (!selected) return null;
              const stats = calculateAttendanceStatus(selected.attended, selected.total);
              return (
                <div className="bg-sao-bg/50 p-3 rounded-lg border border-sao-border/50 text-xs space-y-1 mb-4">
                  <div className="flex justify-between">
                    <span className="text-sao-text/60">Current Score:</span>
                    <span className="font-bold text-white">{selected.attended} / {selected.total} ({stats.percent}%)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sao-text/60">Target Status:</span>
                    <span className={stats.safe ? 'text-sao-mint font-bold' : 'text-sao-pink font-bold'}>
                      {stats.status} {stats.classes}
                    </span>
                  </div>
                </div>
              );
            })()}
          </div>

          <div className="grid grid-cols-2 gap-2 mt-4">
            <button
              onClick={() => updateAttendance(extraClassSub, 1, 1)}
              className="py-2.5 rounded-lg bg-sao-mint/15 border border-sao-mint text-sao-mint hover:bg-sao-mint hover:text-sao-bg transition-colors font-bold text-xs uppercase tracking-wider"
            >
              Attended (+1)
            </button>
            <button
              onClick={() => updateAttendance(extraClassSub, 0, 1)}
              className="py-2.5 rounded-lg bg-sao-pink/15 border border-sao-pink text-sao-pink hover:bg-sao-pink hover:text-sao-bg transition-colors font-bold text-xs uppercase tracking-wider"
            >
              Missed (+1)
            </button>
          </div>
        </div>
      </div>

      {/* FILTER TABS */}
      <div className="flex items-center justify-between border-b border-sao-border pb-3">
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setFilterType('ALL')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
              filterType === 'ALL'
                ? 'bg-sao-blue text-sao-bg shadow-[0_0_10px_rgba(147,197,253,0.3)]'
                : 'bg-sao-surface border border-sao-border text-sao-text/60 hover:text-sao-text hover:border-sao-blue/50'
            }`}
          >
            ALL NODES ({subjects.length})
          </button>
          <button
            onClick={() => setFilterType('THEORY')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              filterType === 'THEORY'
                ? 'bg-sao-mint text-sao-bg shadow-[0_0_10px_rgba(134,239,172,0.3)]'
                : 'bg-sao-surface border border-sao-border text-sao-text/60 hover:text-sao-text hover:border-sao-mint/50'
            }`}
          >
            <BookOpen size={13} />
            THEORY ({theorySubs.length})
          </button>
          <button
            onClick={() => setFilterType('LAB')}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
              filterType === 'LAB'
                ? 'bg-sao-purple text-sao-bg shadow-[0_0_10px_rgba(216,180,254,0.3)]'
                : 'bg-sao-surface border border-sao-border text-sao-text/60 hover:text-sao-text hover:border-sao-purple/50'
            }`}
          >
            <FlaskConical size={13} />
            LAB / PRACTICAL ({labSubs.length})
          </button>
        </div>

        <span className="text-[11px] text-sao-text/40 hidden sm:inline">
          Threshold: 75% Mandatory
        </span>
      </div>

      {/* INDEPENDENT SUBJECT TRACKER MATRIX */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredSubjects.map((sub) => {
          const stats = calculateAttendanceStatus(sub.attended, sub.total);
          const percent = stats.percent;
          const isTheory = sub.type === 'THEORY';

          return (
            <div
              key={sub.id}
              className={`sao-panel p-5 border-t-2 ${sub.border} flex flex-col justify-between`}
            >
              <div>
                {/* Header with Type & AAP button */}
                <div className="flex justify-between items-start gap-2 mb-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-sao-text/40">{sub.code}</span>
                      <span className={`text-[10px] px-1.5 py-0.5 rounded font-mono ${
                        isTheory
                          ? 'bg-sao-mint/15 text-sao-mint border border-sao-mint/30'
                          : 'bg-sao-purple/15 text-sao-purple border border-sao-purple/30'
                      }`}>
                        {sub.type} • {sub.credits} CR
                      </span>
                    </div>
                    <h3 className="text-base font-bold font-orbitron text-white mt-1 leading-snug">
                      {sub.name}
                    </h3>
                  </div>

                  <button
                    onClick={() => setActiveAAPModal(sub)}
                    className="p-1.5 rounded-lg bg-sao-bg border border-sao-border hover:border-sao-blue text-sao-text/60 hover:text-sao-blue transition-colors flex items-center gap-1 text-[11px]"
                    title="View Subject Academic Activity Plan (AAP)"
                  >
                    <Info size={14} />
                    <span className="text-[10px] hidden sm:inline">AAP</span>
                  </button>
                </div>

                {/* Percentage & Progress Bar */}
                <div className="my-3">
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="text-xs text-sao-text/60">Attendance Level:</span>
                    <span className={`text-2xl font-bold font-orbitron ${
                      percent >= 75 ? 'text-sao-mint' : 'text-sao-pink'
                    }`}>
                      {percent}%
                    </span>
                  </div>
                  <div className="w-full h-2 bg-sao-bg rounded-full overflow-hidden border border-sao-border/50">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        percent >= 75 ? 'bg-sao-mint' : 'bg-sao-pink shadow-[0_0_8px_#f9a8d4]'
                      }`}
                      style={{ width: `${Math.min(percent, 100)}%` }}
                    />
                  </div>
                </div>

                {/* Faculty & Room Quick Info */}
                <div className="text-[11px] text-sao-text/50 space-y-0.5 mb-4">
                  <div className="flex items-center gap-1.5 truncate">
                    <User size={12} className="text-sao-peach shrink-0" />
                    <span className="truncate">{sub.aap?.facultyInitials || sub.aap?.faculty || 'Faculty TBA'}</span>
                  </div>
                  <div className="flex items-center gap-1.5 truncate">
                    <MapPin size={12} className="text-sao-purple shrink-0" />
                    <span className="truncate">{sub.aap?.rooms || 'Room TBA'}</span>
                  </div>
                </div>
              </div>

              <div>
                {/* Separated Adjusters: Attended and Total */}
                <div className="space-y-2 pt-2 border-t border-sao-border/50 text-xs">
                  {/* Attended Adjuster */}
                  <div className="flex items-center justify-between bg-sao-bg/60 p-2 rounded-lg border border-sao-border/40">
                    <button
                      onClick={() => updateAttendance(sub.id, -1, 0)}
                      disabled={sub.attended <= 0}
                      className="w-7 h-7 rounded bg-sao-surface hover:bg-sao-border text-sao-text disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center font-bold"
                    >
                      -
                    </button>
                    <div className="flex items-center gap-1.5 font-mono">
                      <span className="text-sao-text/60">Attended:</span>
                      <input
                        type="number"
                        min="0"
                        max={sub.total}
                        value={sub.attended}
                        onChange={(e) => setDirectAttendance(sub.id, e.target.value, sub.total)}
                        className="w-12 bg-sao-surface border border-sao-border rounded text-center text-sao-blue font-bold text-xs py-0.5 focus:outline-none focus:border-sao-blue"
                      />
                    </div>
                    <button
                      onClick={() => updateAttendance(sub.id, 1, 0)}
                      disabled={sub.attended >= sub.total && sub.total > 0}
                      className="w-7 h-7 rounded bg-sao-surface hover:bg-sao-border text-sao-text disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center font-bold"
                    >
                      +
                    </button>
                  </div>

                  {/* Total Classes Adjuster */}
                  <div className="flex items-center justify-between bg-sao-bg/60 p-2 rounded-lg border border-sao-border/40">
                    <button
                      onClick={() => updateAttendance(sub.id, 0, -1)}
                      disabled={sub.total <= 0}
                      className="w-7 h-7 rounded bg-sao-surface hover:bg-sao-border text-sao-text disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center font-bold"
                    >
                      -
                    </button>
                    <div className="flex items-center gap-1.5 font-mono">
                      <span className="text-sao-text/60">Total Conducted:</span>
                      <input
                        type="number"
                        min="0"
                        value={sub.total}
                        onChange={(e) => setDirectAttendance(sub.id, sub.attended, e.target.value)}
                        className="w-12 bg-sao-surface border border-sao-border rounded text-center text-white font-bold text-xs py-0.5 focus:outline-none focus:border-sao-blue"
                      />
                    </div>
                    <button
                      onClick={() => updateAttendance(sub.id, 0, 1)}
                      className="w-7 h-7 rounded bg-sao-surface hover:bg-sao-border text-sao-text flex items-center justify-center font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* 75% Safe Line Calculation Result */}
                <div className={`mt-3 p-2 rounded-lg text-center text-xs font-mono font-bold ${
                  stats.safe
                    ? 'bg-sao-mint/10 text-sao-mint border border-sao-mint/30'
                    : 'bg-sao-pink/10 text-sao-pink border border-sao-pink/30 animate-pulse'
                }`}>
                  {stats.status}: {stats.classes} {stats.classes === 1 ? 'class' : 'classes'}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* AAP METADATA INLINE MODAL (Themed Dark-Mode Orbitron, NO browser alerts) */}
      {activeAAPModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 animate-fade-in">
          <div className="sao-panel max-w-xl w-full p-6 border-2 border-sao-blue space-y-4 max-h-[90vh] overflow-y-auto custom-scrollbar">
            {/* Modal Header */}
            <div className="flex justify-between items-start border-b border-sao-border pb-3">
              <div>
                <span className="text-xs text-sao-text/50 font-mono">
                  ACADEMIC ACTIVITY PLAN (AAP) • {activeAAPModal.code}
                </span>
                <h3 className="text-xl font-bold font-orbitron text-sao-blue mt-0.5">
                  {activeAAPModal.name}
                </h3>
              </div>
              <button
                onClick={() => setActiveAAPModal(null)}
                className="p-1 rounded bg-sao-surface border border-sao-border text-sao-text/60 hover:text-sao-pink hover:border-sao-pink transition-colors"
              >
                <X size={18} />
              </button>
            </div>

            {/* Assessment Architecture Table */}
            <div className="grid grid-cols-4 gap-2 text-center text-xs font-mono">
              <div className="bg-sao-bg/70 p-2.5 rounded-lg border border-sao-border/50">
                <span className="text-[10px] text-sao-text/50 block">COMPONENT</span>
                <span className="font-bold text-white">{activeAAPModal.type}</span>
              </div>
              <div className="bg-sao-bg/70 p-2.5 rounded-lg border border-sao-border/50">
                <span className="text-[10px] text-sao-text/50 block">CREDITS</span>
                <span className="font-bold text-sao-peach">{activeAAPModal.credits} CR</span>
              </div>
              <div className="bg-sao-bg/70 p-2.5 rounded-lg border border-sao-border/50">
                <span className="text-[10px] text-sao-text/50 block">MAX TOTAL</span>
                <span className="font-bold text-sao-mint">{activeAAPModal.maxMarks} M</span>
              </div>
              <div className="bg-sao-bg/70 p-2.5 rounded-lg border border-sao-border/50">
                <span className="text-[10px] text-sao-text/50 block">SPLIT (I/M/E)</span>
                <span className="font-bold text-sao-purple">
                  {activeAAPModal.maxISA} / {activeAAPModal.maxMSE} / {activeAAPModal.maxESE}
                </span>
              </div>
            </div>

            {/* AAP Details Content */}
            <div className="space-y-3 text-xs font-mono">
              <div className="bg-sao-bg/50 p-3 rounded-lg border border-sao-border/40">
                <span className="text-sao-text/50 block text-[10px] uppercase">Assigned Faculty:</span>
                <span className="text-white font-bold text-sm">{activeAAPModal.aap?.faculty || 'Not Assigned'}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="bg-sao-bg/50 p-3 rounded-lg border border-sao-border/40">
                  <span className="text-sao-text/50 block text-[10px] uppercase">Classrooms / Lab:</span>
                  <span className="text-sao-blue font-bold">{activeAAPModal.aap?.rooms || 'TBA'}</span>
                </div>
                <div className="bg-sao-bg/50 p-3 rounded-lg border border-sao-border/40">
                  <span className="text-sao-text/50 block text-[10px] uppercase">Faculty Office / Cabin:</span>
                  <span className="text-sao-purple font-bold">{activeAAPModal.aap?.office || 'TBA'}</span>
                </div>
              </div>

              <div className="bg-sao-bg/50 p-3 rounded-lg border border-sao-border/40">
                <span className="text-sao-text/50 block text-[10px] uppercase">Division & Batch Allocation:</span>
                <span className="text-white">{activeAAPModal.aap?.batchSplit || 'Common Lecture'}</span>
              </div>

              <div className="bg-sao-bg/50 p-3.5 rounded-lg border-l-2 border-sao-mint text-sao-text/90 leading-relaxed">
                <span className="text-sao-mint font-bold block text-[10px] uppercase mb-1">
                  Subject Assessment & Evaluation Architecture:
                </span>
                {activeAAPModal.aap?.assessmentNotes || 'No custom assessment notes logged.'}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="pt-2 flex justify-end">
              <button
                onClick={() => setActiveAAPModal(null)}
                className="px-4 py-2 rounded-lg bg-sao-blue/20 border border-sao-blue text-sao-blue hover:bg-sao-blue hover:text-sao-bg transition-colors text-xs font-bold font-orbitron"
              >
                CLOSE INTEL
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
