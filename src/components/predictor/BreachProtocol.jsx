import { useState } from 'react';
import { calculateSafeLine, GRADING_SCALE } from '../../logic/grading';
import { Plus } from 'lucide-react';

let _asgIdCounter = 1000;
const generateAsgId = () => `yui-asg-${_asgIdCounter++}`;

export default function BreachProtocol({ subjects }) {
  const [selectedSub, setSelectedSub] = useState(subjects[0].id);
  const [target, setTarget] = useState(9);
  const [mse, setMse] = useState(0);
  
  const [assignments, setAssignments] = useState([]);
  const [newAsg, setNewAsg] = useState({ total: '', obtained: '' });

  const sub = subjects.find(s => s.id === selectedSub);
  const maxISA = sub.maxMarks - sub.maxESE - sub.maxMSE;
  
  const totalAsgMax = assignments.reduce((acc, curr) => acc + curr.total, 0);
  const totalAsgObt = assignments.reduce((acc, curr) => acc + curr.obtained, 0);
  
  const calculatedISA = totalAsgMax === 0 ? 0 : Math.round((totalAsgObt / totalAsgMax) * maxISA);
  const reqMarks = calculateSafeLine(target, calculatedISA, mse, sub.maxMarks, sub.maxESE);
  
  const addAssignment = () => {
    if (newAsg.total && newAsg.obtained) {
      setAssignments([...assignments, { id: generateAsgId(), total: Number(newAsg.total), obtained: Number(newAsg.obtained) }]);
      setNewAsg({ total: '', obtained: '' });
    }
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-3xl font-bold text-sao-purple mb-8">BREACH PROTOCOL: CGPA</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="space-y-6">
          <div className="sao-panel p-6">
            <div className="space-y-4 font-mono">
              <div>
                <label className="text-xs text-sao-text/50">TARGET NODE</label>
                <select className="w-full bg-sao-bg border border-sao-border p-2 mt-1 rounded text-sao-text focus:outline-none focus:border-sao-purple" value={selectedSub} onChange={(e) => { setSelectedSub(e.target.value); setAssignments([]); setMse(0); }}>
                  {subjects.map(s => <option key={s.id} value={s.id}>{s.name} (Max {s.maxMarks})</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs text-sao-text/50">TARGET GRADE (ABSOLUTE)</label>
                <select className="w-full bg-sao-bg border border-sao-border p-2 mt-1 rounded text-sao-text focus:outline-none focus:border-sao-purple" value={target} onChange={(e) => setTarget(Number(e.target.value))}>
                  {GRADING_SCALE.map(g => <option key={g.points} value={g.points}>{g.grade} ({g.points} Pt) - {g.minPercent}%</option>)}
                </select>
              </div>
              <div>
                <label className="text-xs text-sao-text/50">MSE SCORE (Max {sub.maxMSE})</label>
                <input type="number" className="w-full bg-sao-bg border border-sao-border p-2 rounded text-sao-text mt-1 focus:outline-none focus:border-sao-purple" value={mse} onChange={e => setMse(Number(e.target.value))} max={sub.maxMSE} min={0} />
              </div>
            </div>
          </div>

          <div className="sao-panel p-6">
            <div className="flex justify-between items-center mb-4 border-b border-sao-border pb-2">
              <h3 className="text-sm font-bold text-sao-blue">ISA AGGREGATOR (Max {maxISA})</h3>
              <span className="text-lg font-bold text-sao-mint">{calculatedISA} <span className="text-xs font-mono text-sao-text/50">/ {maxISA}</span></span>
            </div>
            
            <div className="space-y-2 mb-4 max-h-32 overflow-y-auto">
              {assignments.map((asg, idx) => (
                <div key={asg.id} className="flex justify-between text-sm font-mono bg-sao-bg/50 p-2 rounded border border-sao-border/50">
                  <span className="text-sao-text/70">Assignment {idx + 1}</span>
                  <span className="text-white">{asg.obtained} / {asg.total}</span>
                </div>
              ))}
              {assignments.length === 0 && <p className="text-xs font-mono text-sao-text/40 text-center py-2">No assignments logged.</p>}
            </div>

            <div className="flex gap-2 font-mono">
              <input type="number" placeholder="Obtained" className="w-1/2 bg-sao-bg border border-sao-border p-2 rounded text-sao-text text-sm focus:outline-none focus:border-sao-blue" value={newAsg.obtained} onChange={e => setNewAsg({...newAsg, obtained: e.target.value})} />
              <input type="number" placeholder="Out of (Max)" className="w-1/2 bg-sao-bg border border-sao-border p-2 rounded text-sao-text text-sm focus:outline-none focus:border-sao-blue" value={newAsg.total} onChange={e => setNewAsg({...newAsg, total: e.target.value})} />
              <button onClick={addAssignment} className="bg-sao-blue/20 text-sao-blue px-3 rounded hover:bg-sao-blue hover:text-sao-bg transition-colors flex items-center justify-center"><Plus size={18}/></button>
            </div>
          </div>
        </div>

        <div className="sao-panel p-6 flex flex-col items-center justify-center relative overflow-hidden h-[400px]">
          <div className="absolute inset-0 bg-sao-purple/5 border-[1px] border-sao-purple/20 m-2 rounded-xl pointer-events-none"></div>
          <h3 className="text-sm font-mono text-sao-text/50 mb-4 tracking-widest">REQUIRED ESE OVERRIDE</h3>
          <div className="text-7xl font-bold text-sao-purple drop-shadow-[0_0_15px_rgba(216,180,254,0.5)]">
            {reqMarks}
          </div>
          <p className="font-mono text-sao-text/40 mt-4">Out of {sub.maxESE} Max</p>
          {(reqMarks > sub.maxESE || typeof reqMarks === 'string') && <p className="text-red-500 text-xs font-mono mt-2 animate-pulse">FATAL ERROR: THRESHOLD EXCEEDS EXAM MAX</p>}
        </div>
      </div>
    </div>
  );
}