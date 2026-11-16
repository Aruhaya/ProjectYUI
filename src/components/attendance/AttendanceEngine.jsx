import { useState } from 'react';
import { calculateAttendanceStatus } from '../../logic/store';
import { Check, X } from 'lucide-react';

export default function AttendanceEngine({ store }) {
  const { subjects, updateAttendance, timetable, holidays } = store;
  
  const today = new Date();
  const dayName = today.toLocaleDateString('en-US', { weekday: 'long' });
  const todaysClasses = timetable[dayName] || [];
  
  // Check if today is flagged as a holiday
  const dayIndex = today.getDate() - 1; // 0-indexed for the 30-day matrix
  const isHoliday = holidays.includes(dayIndex);
  
  const [extraClassSub, setExtraClassSub] = useState(subjects[0].id);

  return (
    <div className="space-y-8 animate-fade-in">
      <h2 className="text-3xl font-bold text-sao-blue mb-4">ATTENDANCE ENGINE</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* INPUT 1: Daily Prompt */}
        <div className="sao-panel p-6 lg:col-span-2">
          <h3 className="text-xl font-bold text-sao-text mb-4 border-b border-sao-border pb-2">
            DAILY PROTOCOL: {dayName.toUpperCase()}
          </h3>
          
          {isHoliday ? (
            <div className="bg-sao-purple/10 border border-sao-purple p-4 rounded text-center">
              <p className="text-sao-purple font-mono">SYSTEM PAUSED: HOLIDAY OVERRIDE ACTIVE</p>
            </div>
          ) : todaysClasses.length === 0 ? (
            <p className="text-sao-text/50 font-mono">No classes scheduled.</p>
          ) : (
            <div className="space-y-3">
              {todaysClasses.map((cls, idx) => (
                <div key={idx} className="flex justify-between items-center bg-sao-bg/50 p-3 rounded border border-sao-border/50">
                  <div>
                    <p className="font-mono text-sm text-sao-text">{cls.name}</p>
                    <p className="text-xs text-sao-text/40 font-mono mt-1">{cls.time} | {cls.room}</p>
                  </div>
                  {cls.id.includes('lab_slot') ? (
                    <span className="text-xs text-sao-purple font-mono border border-sao-purple/30 px-2 py-1 rounded">Log via grid (Batch Split)</span>
                  ) : (
                    <div className="flex gap-2">
                      {/* +1 Attended, +1 Total */}
                      <button onClick={() => updateAttendance(cls.id, 1, 1)} className="p-2 rounded bg-sao-surface hover:bg-sao-mint/20 text-sao-mint transition-colors"><Check size={16} /></button>
                      {/* 0 Attended, +1 Total */}
                      <button onClick={() => updateAttendance(cls.id, 0, 1)} className="p-2 rounded bg-sao-surface hover:bg-sao-pink/20 text-sao-pink transition-colors"><X size={16} /></button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* INPUT 2: Extra Class */}
        <div className="sao-panel p-6 flex flex-col">
          <h3 className="text-xl font-bold text-sao-text mb-4 border-b border-sao-border pb-2">EXTRA CLASS</h3>
          <select 
            className="w-full bg-sao-bg border border-sao-border text-sao-text p-3 mb-4 rounded font-mono text-sm focus:outline-none focus:border-sao-blue"
            value={extraClassSub}
            onChange={(e) => setExtraClassSub(e.target.value)}
          >
            {subjects.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
          <div className="grid grid-cols-2 gap-2 mt-auto">
            <button onClick={() => updateAttendance(extraClassSub, 1, 1)} className="py-3 rounded bg-sao-mint/10 border border-sao-mint text-sao-mint hover:bg-sao-mint hover:text-sao-bg transition-colors font-bold text-xs uppercase tracking-wider">Attended</button>
            <button onClick={() => updateAttendance(extraClassSub, 0, 1)} className="py-3 rounded bg-sao-pink/10 border border-sao-pink text-sao-pink hover:bg-sao-pink hover:text-sao-bg transition-colors font-bold text-xs uppercase tracking-wider">Missed</button>
          </div>
        </div>
      </div>

      {/* INPUT 3: The Fixed Manual Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {subjects.map((sub) => {
          const stats = calculateAttendanceStatus(sub.attended, sub.total);
          const percent = sub.total === 0 ? 0 : Math.round((sub.attended / sub.total) * 100);
          
          return (
            <div key={sub.id} className={`sao-panel p-5 border-t-2 ${sub.border}`}>
              <div className="flex justify-between items-start mb-4">
                <div>
                  <p className="text-xs font-mono text-sao-text/40">{sub.code}</p>
                  <h3 className="text-lg font-bold mt-1 truncate max-w-[180px]">{sub.name}</h3>
                </div>
                <span className={`text-xl font-bold ${percent >= 75 ? 'text-sao-mint' : 'text-sao-pink'}`}>
                  {percent}%
                </span>
              </div>
              
              {/* Separated Adjusters */}
              <div className="space-y-2 mt-4">
                <div className="flex items-center justify-between bg-sao-bg/50 p-2 rounded-lg">
                  <button onClick={() => updateAttendance(sub.id, -1, 0)} className="w-8 h-8 rounded bg-sao-surface hover:bg-sao-border text-sao-text">-</button>
                  <span className="font-mono text-sm text-sao-blue">Attended: {sub.attended}</span>
                  <button onClick={() => updateAttendance(sub.id, 1, 0)} className="w-8 h-8 rounded bg-sao-surface hover:bg-sao-border text-sao-text">+</button>
                </div>
                <div className="flex items-center justify-between bg-sao-bg/50 p-2 rounded-lg">
                  <button onClick={() => updateAttendance(sub.id, 0, -1)} className="w-8 h-8 rounded bg-sao-surface hover:bg-sao-border text-sao-text">-</button>
                  <span className="font-mono text-sm text-sao-text/70">Total: {sub.total}</span>
                  <button onClick={() => updateAttendance(sub.id, 0, 1)} className="w-8 h-8 rounded bg-sao-surface hover:bg-sao-border text-sao-text">+</button>
                </div>
              </div>
              
              <p className={`text-xs font-mono mt-4 text-center ${stats.safe ? 'text-sao-mint' : 'text-sao-pink animate-pulse'}`}>
                {stats.status}: <span className="font-bold">{stats.classes}</span>
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}