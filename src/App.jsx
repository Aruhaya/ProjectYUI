import { useState } from 'react';
import RadialMenu from './components/layout/RadialMenu';
import AttendanceEngine from './components/attendance/AttendanceEngine';
import LiveHUD from './components/dashboard/LiveHUD';
import BreachProtocol from './components/predictor/BreachProtocol';
import WinterArc from './components/calendar/WinterArc';
import { useYuiStore } from './logic/store';
import { calculateProjectedSGPA } from './logic/grading';
import { Volume2 } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const store = useYuiStore();

  const totalClasses = store.subjects.reduce((acc, curr) => acc + curr.total, 0);
  const totalAttended = store.subjects.reduce((acc, curr) => acc + curr.attended, 0);
  const masterHP = totalClasses === 0 ? 100 : (totalAttended / totalClasses) * 100;
  const masterMP = calculateProjectedSGPA(store.subjects);

  return (
    <div className="w-full min-h-screen p-6 md:p-12 relative overflow-x-hidden transition-colors duration-1000 ease-in-out">
      
      {/* HUD AUDIO & HP BARS */}
      <div className="fixed top-0 left-0 w-full p-4 flex justify-between items-start z-50 pointer-events-none">
        <div className="w-64 space-y-2 pointer-events-auto">
          <div className="flex justify-between text-[10px] font-mono"><span className="text-sao-mint font-bold">MASTER HP (ATT)</span><span>{masterHP.toFixed(1)}%</span></div>
          <div className="w-full h-3 bg-sao-surface rounded-r-full overflow-hidden border border-sao-border"><div className="h-full bg-sao-mint shadow-[0_0_10px_#86efac]" style={{width: `${masterHP}%`}}></div></div>
          <div className="flex justify-between text-[10px] font-mono mt-1"><span className="text-sao-blue font-bold">MASTER MP (SGPA)</span><span>{masterMP.toFixed(2)}</span></div>
          <div className="w-4/5 h-2 bg-sao-surface rounded-r-full overflow-hidden border border-sao-border"><div className="h-full bg-sao-blue shadow-[0_0_10px_#93c5fd]" style={{width: `${Math.min((masterMP / 10) * 100, 100)}%`}}></div></div>
        </div>
        <button className="pointer-events-auto text-sao-text/30 hover:text-sao-blue"><Volume2 size={20}/></button>
      </div>

      {/* SAO TOAST NOTIFICATIONS */}
      <div className="fixed top-20 right-4 z-50 space-y-2 pointer-events-none">
        {store.toasts.map(t => (
          <div key={t.id} className="bg-sao-surface border border-sao-blue text-sao-blue px-4 py-2 rounded shadow-[0_0_15px_rgba(147,197,253,0.3)] font-mono text-sm animate-fade-in pointer-events-auto">
            [SYS] {t.msg}
          </div>
        ))}
      </div>

      <RadialMenu setActiveTab={setActiveTab} />

      <div className="max-w-6xl mx-auto z-10 relative pt-12 pb-24">
        {activeTab === 'dashboard' && <LiveHUD store={store} />}
        {activeTab === 'attendance' && <AttendanceEngine store={store} />}
        {activeTab === 'predictor' && <BreachProtocol store={store} subjects={store.subjects} />}
        {activeTab === 'calendar' && <WinterArc store={store} />}
      </div>
    </div>
  );
}