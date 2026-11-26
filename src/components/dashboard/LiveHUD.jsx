import { useState, useEffect } from 'react';
import { MapPin, User, ShieldAlert, FileText, Plus, Download, Upload, FlaskConical, BookOpen, Clock } from 'lucide-react';

let _taskIdCounter = 5000;
const generateSafeId = () => `yui-task-${_taskIdCounter++}`;

export default function LiveHUD({ store }) {
  const [time, setTime] = useState(new Date());
  const [terminalText, setTerminalText] = useState('');
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', due: '', type: 'SIDE' });
  const [doBlockInput, setDoBlockInput] = useState({ activeId: null, text: '' });
  const fullText = ">> PROJECT YUI v2.0 ONLINE... DUAL-TRACK ATTENDANCE ENGINE ENGAGED...";

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    let i = 0;
    const typeWriter = setInterval(() => {
      setTerminalText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(typeWriter);
    }, 40);
    return () => {
      clearInterval(timer);
      clearInterval(typeWriter);
    };
  }, []);

  const today = time.toLocaleDateString('en-US', { weekday: 'long' });
  const isWeekend = today === 'Saturday' || today === 'Sunday';
  const todaysClasses = store.timetable[today] || [];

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
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8 font-mono">
      {/* LEFT 2 COLUMNS: TODAY PROTOCOL TIMETABLE */}
      <div className="sao-panel p-6 lg:col-span-2 flex flex-col justify-between relative overflow-hidden">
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
  );
}
