import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import RadialMenu from './components/layout/RadialMenu';
import AttendanceEngine from './components/attendance/AttendanceEngine';
import LiveHUD from './components/dashboard/LiveHUD';
import BreachProtocol from './components/predictor/BreachProtocol';
import WinterArc from './components/calendar/WinterArc';
import { useYuiStore } from './logic/store';
import { calculateProjectedSGPA } from './logic/grading';
import { Volume2, Sparkles, Terminal, Shield, Cpu } from 'lucide-react';

const SKINS = [
  {
    id: 'sao',
    name: 'AINCRAD // CLASSIC',
    short: 'SAO',
    font: 'Orbitron',
    color: '#93c5fd',
    accentBorder: 'border-blue-400/50',
    icon: Shield,
    desc: 'Deep slate neon HUD'
  },
  {
    id: 'cyberpunk',
    name: 'NETRUNNER // 2077',
    short: 'CYBER',
    font: 'Chakra Petch',
    color: '#fcee0a',
    accentBorder: 'border-yellow-400/70',
    icon: Cpu,
    desc: 'High-contrast Cyberpunk Grid'
  },
  {
    id: 'yorha',
    name: 'YORHA // COMMAND',
    short: 'YORHA',
    font: 'Space Mono',
    color: '#e5dec9',
    accentBorder: 'border-[#c5a059]/70',
    icon: Terminal,
    desc: 'Tactical Monochrome Pod UI'
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('yui_theme') || 'sao';
    } catch {
      return 'sao';
    }
  });

  const store = useYuiStore();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleSelectTheme = (newTheme) => {
    setTheme(newTheme);
    try {
      localStorage.setItem('yui_theme', newTheme);
    } catch {
      // Storage unavailable or disabled
    }
    store.addToast(`TACTICAL SKIN ACTIVATED: ${newTheme.toUpperCase()}`);
  };

  const totalClasses = store.subjects.reduce((acc, curr) => acc + curr.total, 0);
  const totalAttended = store.subjects.reduce((acc, curr) => acc + curr.attended, 0);
  const masterHP = totalClasses === 0 ? 100 : (totalAttended / totalClasses) * 100;
  const masterMP = calculateProjectedSGPA(store.subjects);

  const activeSkinObj = SKINS.find(s => s.id === theme) || SKINS[0];

  return (
    <div 
      data-theme={theme} 
      className="app-container w-full min-h-screen p-4 md:p-8 lg:p-12 relative overflow-x-hidden transition-all duration-500 ease-out"
    >
      {/* TOP MASTER BAR & THEME SKIN SELECTOR NAVBAR */}
      <header className="sticky top-0 z-50 mb-8 w-full max-w-6xl mx-auto backdrop-blur-none">
        <div className="sao-panel p-3 px-4 flex flex-col md:flex-row justify-between items-center gap-4">
          
          {/* VIT EXCS MASTER HUD BARS */}
          <div className="flex items-center gap-6 w-full md:w-auto">
            <div className="w-48 sm:w-56 space-y-1.5">
              <div className="flex justify-between text-[10px] font-mono tracking-wider">
                <span className="text-sao-mint font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-sao-mint animate-pulse" />
                  MASTER HP (ATT)
                </span>
                <span className="text-white/80">{masterHP.toFixed(1)}%</span>
              </div>
              <div className="w-full h-2 bg-black/50 rounded-full overflow-hidden border border-sao-border">
                <div 
                  className="h-full bg-sao-mint transition-all duration-500" 
                  style={{ width: `${Math.min(masterHP, 100)}%` }}
                />
              </div>

              <div className="flex justify-between text-[10px] font-mono tracking-wider">
                <span className="text-sao-blue font-bold flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-sao-blue animate-pulse" />
                  PROJECTED SGPA (MP)
                </span>
                <span className="text-white/80">{masterMP.toFixed(2)} / 10.0</span>
              </div>
              <div className="w-full h-1.5 bg-black/50 rounded-full overflow-hidden border border-sao-border">
                <div 
                  className="h-full bg-sao-blue transition-all duration-500" 
                  style={{ width: `${Math.min((masterMP / 10) * 100, 100)}%` }}
                />
              </div>
            </div>

            <button 
              className="hidden sm:flex text-sao-text/40 hover:text-sao-blue p-2 rounded border border-transparent hover:border-sao-border transition-colors"
              title="Tactical Audio Frequency"
              onClick={() => store.addToast('TACTICAL AUDIO: 44.1kHz STEREO ACTIVE')}
            >
              <Volume2 size={18} />
            </button>
          </div>

          {/* THEME / SKIN REROLL NAVIGATION BAR */}
          <nav aria-label="Tactical Theme Switcher" className="flex items-center gap-1.5 bg-black/40 p-1.5 rounded-lg border border-sao-border w-full md:w-auto justify-center">
            <div className="hidden lg:flex items-center gap-1.5 px-2 text-[10px] font-mono text-white/50 tracking-widest border-r border-sao-border mr-1">
              <Sparkles size={12} className="text-sao-accent" />
              <span>SKIN MATRIX:</span>
            </div>
            {SKINS.map((s) => {
              const Icon = s.icon;
              const isActive = theme === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => handleSelectTheme(s.id)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono tracking-wider uppercase transition-all duration-300 rounded ${
                    isActive
                      ? 'bg-sao-surface text-white font-bold border shadow-sm'
                      : 'text-white/60 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                  style={{
                    borderColor: isActive ? s.color : 'transparent',
                    boxShadow: isActive ? `0 0 10px ${s.color}30` : 'none'
                  }}
                  title={s.desc}
                >
                  <Icon size={13} style={{ color: isActive ? s.color : 'inherit' }} />
                  <span className="hidden sm:inline">{s.name}</span>
                  <span className="sm:hidden">{s.short}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* SAO TOAST NOTIFICATIONS */}
      <aside aria-label="System Notifications" className="fixed top-24 right-4 z-50 space-y-2 pointer-events-none max-w-sm">
        {store.toasts.map(t => (
          <div 
            key={t.id} 
            className="sao-panel text-sao-blue px-4 py-2.5 rounded shadow-lg font-mono text-xs animate-fade-in pointer-events-auto border-l-4 border-l-sao-accent flex items-center gap-2"
          >
            <span className="w-2 h-2 rounded-full bg-sao-accent animate-ping" />
            <span>[SYS] {t.msg}</span>
          </div>
        ))}
      </aside>

      {/* TACTICAL NAVIGATION RADIAL / COMPACT CONTROL */}
      <RadialMenu setActiveTab={setActiveTab} />

      {/* MAIN VIEWPORT WITH ANIMATED TRANSITIONS */}
      <main className="max-w-6xl mx-auto z-10 relative pt-2 pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={`${activeTab}-${theme}`}
            initial={{ opacity: 0, y: 14, filter: 'blur(3px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            exit={{ opacity: 0, y: -14, filter: 'blur(3px)' }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
          >
            {activeTab === 'dashboard' && <LiveHUD store={store} />}
            {activeTab === 'attendance' && <AttendanceEngine store={store} />}
            {activeTab === 'predictor' && <BreachProtocol store={store} subjects={store.subjects} />}
            {activeTab === 'calendar' && <WinterArc store={store} />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* FOOTER STATUS STAMP */}
      <footer className="max-w-6xl mx-auto pt-8 pb-4 text-center text-[10px] font-mono text-white/30 tracking-widest uppercase border-t border-sao-border/40 flex flex-col sm:flex-row justify-between items-center gap-2">
        <div>VIT EXCS SEM-I // SURVIVAL-HUD v2.4</div>
        <div className="flex items-center gap-2">
          <span>ACTIVE SKIN: <strong className="text-white/70">{activeSkinObj.name}</strong></span>
          <span>•</span>
          <span>FONT: <strong className="text-white/70">{activeSkinObj.font}</strong></span>
        </div>
      </footer>
    </div>
  );
}