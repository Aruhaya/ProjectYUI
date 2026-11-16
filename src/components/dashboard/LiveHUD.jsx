import { useState, useEffect } from 'react';
import { MapPin, User, ShieldAlert, FileText, Plus, Download, Upload } from 'lucide-react';

let _taskIdCounter = 1000;
const generateSafeId = () => `yui-task-${_taskIdCounter++}`;

export default function LiveHUD({ store }) {
  const [time, setTime] = useState(new Date());
  const [terminalText, setTerminalText] = useState('');
  const [showTaskForm, setShowTaskForm] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', due: '' });
  const [doBlockInput, setDoBlockInput] = useState({ activeId: null, text: '' });
  const fullText = ">> PROJECT YUI v1.1 ONLINE... AWAITING COMMAND...";
  
  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    let i = 0;
    const typeWriter = setInterval(() => {
      setTerminalText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) clearInterval(typeWriter);
    }, 50);
    return () => { clearInterval(timer); clearInterval(typeWriter); };
  }, []);

  const today = time.toLocaleDateString('en-US', { weekday: 'long' });
  const isWeekend = today === 'Saturday' || today === 'Sunday';
  const todaysClasses = store.timetable[today] || [];

  const handleSaveTask = () => {
    if (newTask.title && newTask.due) {
      store.setQuests([...store.quests, { id: generateSafeId(), type: 'SIDE', title: newTask.title, due: newTask.due, status: 'ACTIVE' }]);
      setNewTask({ title: '', due: '' });
      setShowTaskForm(false);
      store.addToast("Task Scheduled");
    }
  };

  const handleAllocateDO = () => {
    if (doBlockInput.text) {
      store.setQuests([...store.quests, { id: generateSafeId(), type: 'DO_BLOCK', title: doBlockInput.text, status: 'ACTIVE' }]);
      setDoBlockInput({ activeId: null, text: '' });
      store.addToast("DO Block Allocated");
    }
  };

  const getCountdown = (targetDate) => {
    const diff = new Date(targetDate) - time;
    if (diff < 0) return "00:00:00:00";
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / 1000 / 60) % 60);
    return `${d}d ${h}h ${m}m`;
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
      <div className="sao-panel p-6 lg:col-span-2 flex flex-col justify-between relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 flex gap-2">
          <button onClick={store.exportData} className="text-sao-text/50 hover:text-sao-mint transition-colors"><Download size={18}/></button>
          <label className="text-sao-text/50 hover:text-sao-peach cursor-pointer transition-colors"><Upload size={18}/><input type="file" className="hidden" accept=".json" onChange={store.importData}/></label>
        </div>
        
        <div>
          <h2 className="text-2xl font-bold text-sao-blue uppercase mb-2">{today} PROTOCOL</h2>
          <p className="font-mono text-sao-mint h-6">{terminalText}<span className="animate-pulse">_</span></p>
        </div>

        <div className="mt-6 space-y-4">
          {isWeekend ? (
            <div className="border border-sao-border p-4 rounded bg-sao-bg/50"><span className="text-sao-purple font-mono">WEEKEND BYPASS ENGAGED.</span></div>
          ) : todaysClasses.map((cls, idx) => (
            <div key={idx} className={`p-4 rounded border ${cls.isFree ? 'border-dashed border-sao-peach bg-sao-peach/5' : 'bg-sao-bg/50 border-sao-border/50'}`}>
              <div className="flex justify-between items-start">
                <span className="font-bold text-lg text-sao-text flex items-center gap-2">
                  {cls.name} 
                  {cls.isFree && doBlockInput.activeId !== cls.id && (
                    <button onClick={() => setDoBlockInput({ activeId: cls.id, text: '' })} className="text-xs bg-sao-peach/20 text-sao-peach px-2 py-1 rounded hover:bg-sao-peach hover:text-sao-bg transition-colors">ALLOCATE</button>
                  )}
                </span>
                <span className="font-mono text-sm text-sao-text/60">{cls.time}</span>
              </div>

              {cls.isFree && doBlockInput.activeId === cls.id && (
                <div className="mt-3 flex gap-2">
                  <input type="text" placeholder="Designate DO objective..." className="flex-1 bg-sao-bg border border-sao-border rounded px-2 py-1 text-sm font-mono text-sao-text focus:outline-none focus:border-sao-peach" value={doBlockInput.text} onChange={e => setDoBlockInput({...doBlockInput, text: e.target.value})} autoFocus />
                  <button onClick={handleAllocateDO} className="bg-sao-peach/20 text-sao-peach px-3 py-1 rounded text-sm hover:bg-sao-peach hover:text-sao-bg transition-colors">SET</button>
                  <button onClick={() => setDoBlockInput({ activeId: null, text: '' })} className="bg-sao-bg border border-sao-border text-sao-text/50 px-2 py-1 rounded text-sm hover:text-sao-pink">X</button>
                </div>
              )}

              {!cls.isFree && (
                <div className="flex gap-4 font-mono text-sm text-sao-text/70 mt-2">
                  <span className="flex items-center gap-1"><MapPin size={14} className="text-sao-purple"/> {cls.room}</span>
                  <span className="flex items-center gap-1"><User size={14} className="text-sao-peach"/> {cls.prof}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        <div className="sao-panel p-6 border-t-2 border-sao-red">
          <h2 className="text-xl font-bold text-white flex items-center gap-2 mb-4"><ShieldAlert size={20} className="text-red-500 animate-pulse"/> COUNTDOWN ENGINE</h2>
          <div className="space-y-3 font-mono text-sm">
            <div className="flex justify-between border-b border-sao-border pb-1"><span>MSE 2 (Maths)</span><span className="text-sao-peach">{getCountdown('2026-11-16T11:15:00')}</span></div>
            <div className="flex justify-between border-b border-sao-border pb-1"><span>Practicals</span><span className="text-sao-purple">{getCountdown('2026-12-07T09:00:00')}</span></div>
            <div className="flex justify-between"><span>ESE Finals</span><span className="text-sao-red">{getCountdown('2026-12-16T09:00:00')}</span></div>
          </div>
        </div>

        <div className="sao-panel p-6">
          <h2 className="text-xl font-bold text-sao-blue mb-4 flex items-center gap-2"><FileText size={20} /> QUEST LOG</h2>
          <div className="space-y-2 max-h-48 overflow-y-auto pr-2 custom-scrollbar">
            {store.quests.map(q => (
              <div key={q.id} className="flex flex-col bg-sao-bg/50 p-3 rounded border-l-2 border-sao-mint group">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="text-[10px] bg-sao-border px-1 rounded text-white">{q.type}</span>
                    <p className="text-sm mt-1">{q.title}</p>
                    {q.due && <p className="text-[10px] font-mono text-sao-text/50 mt-1">DUE: {q.due}</p>}
                  </div>
                  <button onClick={() => store.setQuests(store.quests.filter(item => item.id !== q.id))} className="opacity-0 group-hover:opacity-100 text-sao-text/30 hover:text-sao-mint text-xs transition-all">DONE</button>
                </div>
              </div>
            ))}

            {showTaskForm ? (
              <div className="bg-sao-bg/80 p-3 rounded border border-sao-border mt-2">
                <input placeholder="Task Title" className="w-full bg-transparent text-sm font-mono text-sao-text border-b border-sao-border mb-2 pb-1 outline-none focus:border-sao-blue" value={newTask.title} onChange={e => setNewTask({...newTask, title: e.target.value})} autoFocus />
                <input type="date" className="w-full bg-transparent text-sm font-mono text-sao-text/70 border-b border-sao-border mb-3 pb-1 outline-none focus:border-sao-blue" value={newTask.due} onChange={e => setNewTask({...newTask, due: e.target.value})} />
                <div className="flex gap-2">
                  <button onClick={handleSaveTask} className="flex-1 bg-sao-blue/20 text-sao-blue py-1 rounded text-xs hover:bg-sao-blue hover:text-sao-bg transition-colors">SAVE</button>
                  <button onClick={() => setShowTaskForm(false)} className="flex-1 bg-sao-bg border border-sao-border text-sao-text/50 py-1 rounded text-xs hover:text-sao-pink transition-colors">CANCEL</button>
                </div>
              </div>
            ) : (
              <button onClick={() => setShowTaskForm(true)} className="w-full mt-2 py-2 border border-dashed border-sao-border text-sao-text/50 hover:text-sao-peach hover:border-sao-peach transition-colors font-mono text-sm rounded flex items-center justify-center gap-2">
                <Plus size={16} /> ADD TASK
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}