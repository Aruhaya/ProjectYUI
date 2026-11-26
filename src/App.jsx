import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import RadialMenu from './components/layout/RadialMenu';
import AttendanceEngine from './components/attendance/AttendanceEngine';
import LiveHUD from './components/dashboard/LiveHUD';
import BreachProtocol from './components/predictor/BreachProtocol';
import WinterArc from './components/calendar/WinterArc';
import { useYuiStore } from './logic/store';
import { calculateProjectedSGPA } from './logic/grading';
import { 
  Sparkles, 
  Terminal, 
  Shield, 
  Cpu, 
  ChevronDown, 
  Zap, 
  Target, 
  Crosshair, 
  Calendar, 
  Flame,
  Activity,
  Layers,
  BookOpen,
  Compass
} from 'lucide-react';

const SKINS = [
  {
    id: 'sao',
    name: 'SAO // AINCRAD',
    short: 'SAO',
    font: 'Orbitron',
    color: '#93c5fd',
    accentBorder: 'border-blue-400/50',
    icon: Shield,
    isLight: false,
    desc: 'VRMMO Floating Crystal Terminal (Dark)'
  },
  {
    id: 'cyberpunk',
    name: 'CYBER // 2077',
    short: 'CYBER',
    font: 'Chakra Petch',
    color: '#fcee0a',
    accentBorder: 'border-yellow-400/70',
    icon: Cpu,
    isLight: false,
    desc: 'Netrunner Cyberdeck Split Terminal (Dark)'
  },
  {
    id: 'persona',
    name: 'PERSONA 5',
    short: 'P5',
    font: 'Bebas Neue',
    color: '#e60012',
    accentBorder: 'border-red-600/70',
    icon: Flame,
    isLight: false,
    desc: 'Phantom Thieves Slanted Comic UI (Dark)'
  },
  {
    id: 'nier',
    name: 'NIER // YORHA ☼',
    short: 'NIER ☼',
    font: 'Space Mono',
    color: '#78644b',
    accentBorder: 'border-[#78644b]/70',
    icon: BookOpen,
    isLight: true,
    desc: 'Pod 042 Warm Ivory Command Archive (Soft Light)'
  },
  {
    id: 'zonai',
    name: 'ZELDA // PURAH ☼',
    short: 'ZONAI ☼',
    font: 'Orbitron',
    color: '#007a82',
    accentBorder: 'border-[#007a82]/70',
    icon: Compass,
    isLight: true,
    desc: 'Ancient Warm Parchment Sheikah Slate (Soft Light)'
  }
];

const NAV_TABS = [
  { 
    id: 'dashboard', 
    label: 'Overview', 
    saoLabel: '⚔️ [01] MAIN HUD (Overview & Safe-Line)',
    cyberLabel: '[RAM 2] DAEMON_OVERVIEW.exe',
    personaLabel: '★ [MISSION 01] PALACE OVERVIEW',
    nierLabel: '[RECORD 01] FIELD STATUS MATRIX',
    zonaiLabel: '✦ [RUNE 01] HUD & COMPASS MATRIX',
    icon: Terminal
  },
  { 
    id: 'attendance', 
    label: 'Attendance', 
    saoLabel: '🛡️ [02] ATTENDANCE CRYSTAL (Safe to Skip)',
    cyberLabel: '[RAM 4] ICE_BREACH_ATTENDANCE.sh',
    personaLabel: '★ [MISSION 02] ATTENDANCE TRIAL',
    nierLabel: '[RECORD 02] ATTENDANCE RATIOS & LABS',
    zonaiLabel: '✦ [RUNE 02] ATTENDANCE SHRINE TRIAL',
    icon: Target
  },
  { 
    id: 'predictor', 
    label: 'CGPA', 
    saoLabel: '🎯 [03] BREACH PROTOCOL (MSE-2 & SGPA)',
    cyberLabel: '[RAM 6] NEURAL_SGPA_PREDICTOR.bin',
    personaLabel: '★ [MISSION 03] ALL-OUT ATTACK SGPA',
    nierLabel: '[RECORD 03] SGPA BREACH SIMULATION',
    zonaiLabel: '✦ [RUNE 03] SGPA SAFE-LINE ALCHEMY',
    icon: Crosshair
  },
  { 
    id: 'calendar', 
    label: 'Winter Arc', 
    saoLabel: '❄️ [04] WINTER ARC (Training Grounds)',
    cyberLabel: '[RAM 2] WINTER_ARC_SUITE.bat',
    personaLabel: '★ [MISSION 04] VELVET ROOM ARC',
    nierLabel: '[RECORD 04] WINTER ARC COMBAT RECS',
    zonaiLabel: '✦ [RUNE 04] WINTER ARC SHRINE QUEST',
    icon: Calendar
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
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
    setIsDropdownOpen(false);
    try {
      localStorage.setItem('yui_theme', newTheme);
    } catch {
      // Storage unavailable
    }
    store.addToast(`TACTICAL SKIN ACTIVATED: ${newTheme.toUpperCase()}`);
  };

  const totalClasses = store.subjects.reduce((acc, curr) => acc + curr.total, 0);
  const totalAttended = store.subjects.reduce((acc, curr) => acc + curr.attended, 0);
  const masterHP = totalClasses === 0 ? 100 : (totalAttended / totalClasses) * 100;
  const masterMP = calculateProjectedSGPA(store.subjects);

  const activeTabObj = NAV_TABS.find(t => t.id === activeTab) || NAV_TABS[0];
  const activeSkinObj = SKINS.find(s => s.id === theme) || SKINS[0];

  return (
    <div 
      data-theme={theme} 
      className="app-container w-full min-h-screen p-3 sm:p-6 lg:p-10 relative overflow-x-hidden transition-all duration-500 ease-out"
    >
      {/* =========================================================================
          TOP UNIVERSE / SKIN MATRIX SELECTOR (ALWAYS ACCESSIBLE)
          ========================================================================= */}
      <header className="sticky top-0 z-50 mb-6 w-full max-w-6xl mx-auto backdrop-blur-none">
        <div className="sao-panel p-2.5 sm:p-3 flex flex-wrap justify-between items-center gap-3">
          
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-sao-accent animate-ping" />
            <span className="text-[11px] font-mono tracking-widest text-white/70 uppercase">
              UNIVERSAL SYSTEM ENGINE // <strong className="text-white">{activeSkinObj.name}</strong>
            </span>
          </div>

          {/* SKIN SWITCHER BUTTONS */}
          <nav aria-label="Game/Anime Skin Switcher" className="flex items-center gap-1.5 bg-black/50 p-1 rounded border border-sao-border">
            <div className="hidden md:flex items-center gap-1 px-2 text-[10px] font-mono text-white/40 tracking-widest border-r border-sao-border mr-1">
              <Sparkles size={11} className="text-sao-accent" />
              <span>SKIN:</span>
            </div>
            {SKINS.map((s) => {
              const Icon = s.icon;
              const isActive = theme === s.id;
              return (
                <button
                  key={s.id}
                  onClick={() => handleSelectTheme(s.id)}
                  className={`flex items-center gap-1.5 px-3 py-1 text-xs font-mono tracking-wider uppercase transition-all duration-300 rounded ${
                    isActive
                      ? 'bg-sao-surface text-white font-bold border shadow-sm'
                      : 'text-white/50 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
                  style={{
                    borderColor: isActive ? s.color : 'transparent',
                    boxShadow: isActive ? `0 0 12px ${s.color}35` : 'none'
                  }}
                  title={s.desc}
                >
                  <Icon size={12} style={{ color: isActive ? s.color : 'inherit' }} />
                  <span className="hidden sm:inline">{s.name}</span>
                  <span className="sm:hidden">{s.short}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* =========================================================================
          THEME 1: SAO (SWORD ART ONLINE: AINCRAD VRMMO TERMINAL)
          ========================================================================= */}
      {theme === 'sao' && (
        <section className="max-w-6xl mx-auto mb-8 space-y-4">
          <div className="sao-panel p-5 rounded-2xl relative overflow-hidden border border-blue-400/40">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              
              {/* Player Avatar & Status */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-sao-blue/20 border border-sao-blue flex items-center justify-center text-sao-blue shadow-[0_0_12px_rgba(147,197,253,0.3)]">
                  <Shield size={24} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-sao-blue tracking-wider">[BEATER // LVL 78]</span>
                    <span className="text-[10px] bg-sao-mint/20 text-sao-mint px-2 py-0.5 rounded font-mono">ONLINE</span>
                  </div>
                  <h1 className="text-lg font-bold text-white tracking-wide font-['Orbitron']">VIT EXCS: FLOOR 74 LABYRINTH</h1>
                  <p className="text-[10px] font-mono text-sao-text/60">GUILD: KNIGHTS OF BLOOD // ASIA-SOUTH SERVER</p>
                </div>
              </div>

              {/* Holographic Crystal Bars */}
              <div className="w-full md:w-64 space-y-2 font-mono text-xs">
                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-sao-mint font-bold flex items-center gap-1">
                      <Activity size={12} /> HP (ATTENDANCE)
                    </span>
                    <span className="text-sao-mint font-bold">{masterHP.toFixed(1)}%</span>
                  </div>
                  <div className="w-full h-3 bg-black/60 rounded-full overflow-hidden border border-sao-mint/40 p-0.5">
                    <div 
                      className="h-full bg-gradient-to-r from-emerald-500 to-sao-mint rounded-full transition-all duration-500 shadow-[0_0_10px_#86efac]"
                      style={{ width: `${Math.min(masterHP, 100)}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-sao-blue font-bold flex items-center gap-1">
                      <Sparkles size={12} /> MP (PROJECTED SGPA)
                    </span>
                    <span className="text-sao-blue font-bold">{masterMP.toFixed(2)} / 10.0</span>
                  </div>
                  <div className="w-full h-2.5 bg-black/60 rounded-full overflow-hidden border border-sao-blue/40 p-0.5">
                    <div 
                      className="h-full bg-gradient-to-r from-blue-600 to-sao-blue rounded-full transition-all duration-500 shadow-[0_0_10px_#93c5fd]"
                      style={{ width: `${Math.min((masterMP / 10) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SAO SYSTEM MENU DROPDOWN & TABS */}
          <div className="flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3">
            {/* Inline SAO Dropdown Menu */}
            <div className="relative">
              <button
                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                className="w-full sm:w-auto flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-sao-surface border border-sao-blue text-sao-blue font-mono text-xs shadow-[0_0_12px_rgba(147,197,253,0.2)] hover:bg-sao-blue/10 transition-all"
              >
                <span className="flex items-center gap-2">
                  <Layers size={14} />
                  <strong>SAO SYSTEM MENU:</strong> {activeTabObj.label}
                </span>
                <ChevronDown size={14} className={`transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} />
              </button>

              <AnimatePresence>
                {isDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: -6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.96 }}
                    className="absolute left-0 mt-2 w-72 rounded-xl bg-sao-surface border border-sao-blue p-2 shadow-2xl z-40 space-y-1"
                  >
                    <div className="text-[10px] font-mono text-white/40 px-3 py-1 border-b border-sao-border">
                      CRYSTAL NAVIGATION PROTOCOLS
                    </div>
                    {NAV_TABS.map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => {
                          setActiveTab(tab.id);
                          setIsDropdownOpen(false);
                          store.addToast(`SAO PROTOCOL: ${tab.label.toUpperCase()}`);
                        }}
                        className={`w-full text-left px-3 py-2 rounded-lg text-xs font-mono transition-colors flex items-center gap-2 ${
                          activeTab === tab.id
                            ? 'bg-sao-blue text-sao-bg font-bold shadow-md'
                            : 'text-white/80 hover:bg-white/5 hover:text-sao-blue'
                        }`}
                      >
                        {tab.saoLabel}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Quick Crystal Pill Tabs */}
            <div className="hidden sm:flex items-center gap-2">
              {NAV_TABS.map((t) => (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-mono transition-all ${
                    activeTab === t.id
                      ? 'bg-sao-blue text-sao-bg font-bold shadow-[0_0_10px_#93c5fd]'
                      : 'bg-sao-surface text-white/60 hover:text-white border border-sao-border'
                  }`}
                >
                  {t.label}
                </button>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          THEME 2: CYBERPUNK 2077 (NETRUNNER CYBERDECK OS)
          ========================================================================= */}
      {theme === 'cyberpunk' && (
        <section className="max-w-6xl mx-auto mb-6 space-y-3 font-['Chakra_Petch']">
          {/* Cyberdeck Netrunner HUD Header */}
          <div className="sao-panel p-4 border border-[#fcee0a] relative bg-[#090b10]">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 border-b border-[#fcee0a]/30 pb-3">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#fcee0a]">
                  <Zap size={14} />
                  <span className="tracking-widest uppercase font-bold">MILITECH PARALINE OS v4.2 // NIGHT CITY GRID</span>
                </div>
                <h1 className="text-xl font-bold tracking-wider text-white uppercase mt-0.5">
                  NETRUNNER CYBERDECK INTERFACE
                </h1>
              </div>

              {/* RAM & Overclock Meters */}
              <div className="flex items-center gap-4 text-xs font-mono">
                <div className="bg-black/80 px-3 py-1.5 border border-[#fcee0a]/40">
                  <span className="text-[#fcee0a] font-bold">RAM:</span>
                  <span className="text-white ml-2">■■■■■□□□ (5/8)</span>
                </div>
                <div className="bg-black/80 px-3 py-1.5 border border-[#00f0ff]/40">
                  <span className="text-[#00f0ff] font-bold">ICE:</span>
                  <span className="text-white ml-2">FIREWALL SECURE</span>
                </div>
              </div>
            </div>

            {/* Tactical Cyberdeck Dropdown Selector */}
            <div className="pt-3 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3">
              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="w-full sm:w-auto flex items-center justify-between gap-4 px-4 py-2 bg-black border-2 border-[#fcee0a] text-[#fcee0a] font-mono text-xs uppercase shadow-[0_0_12px_rgba(252,238,10,0.3)] hover:bg-[#fcee0a] hover:text-black transition-colors"
                >
                  <span className="flex items-center gap-2 font-bold tracking-wider">
                    <Terminal size={14} />
                    <span>EXECUTE DAEMON // PROTOCOL:</span> {activeTabObj.label.toUpperCase()}
                  </span>
                  <ChevronDown size={14} className={`transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {isDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="absolute left-0 mt-2 w-80 bg-[#0c0e14] border-2 border-[#fcee0a] p-2 shadow-2xl z-40 space-y-1.5"
                    >
                      <div className="text-[10px] font-mono text-[#fcee0a]/70 px-2 py-0.5 border-b border-[#fcee0a]/30 uppercase tracking-widest">
                        // AVAILABLE SUBROUTINES:
                      </div>
                      {NAV_TABS.map((tab) => (
                        <button
                          key={tab.id}
                          onClick={() => {
                            setActiveTab(tab.id);
                            setIsDropdownOpen(false);
                            store.addToast(`DAEMON EXECUTED: ${tab.id.toUpperCase()}`);
                          }}
                          className={`w-full text-left px-3 py-2 text-xs font-mono uppercase tracking-wider transition-all flex items-center justify-between ${
                            activeTab === tab.id
                              ? 'bg-[#fcee0a] text-black font-bold'
                              : 'text-white/80 hover:bg-[#fcee0a]/15 hover:text-[#fcee0a]'
                          }`}
                        >
                          <span>{tab.cyberLabel}</span>
                          <span className="text-[10px] opacity-70">EXEC</span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Quick Daemon Buttons */}
              <div className="flex flex-wrap gap-1.5">
                {NAV_TABS.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setActiveTab(t.id)}
                    className={`px-3 py-1 text-xs font-mono uppercase tracking-wider border transition-all ${
                      activeTab === t.id
                        ? 'bg-[#fcee0a] text-black border-[#fcee0a] font-bold shadow-[0_0_10px_rgba(252,238,10,0.5)]'
                        : 'bg-black text-white/60 hover:text-white border-white/20'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          THEME 3: PERSONA 5 (METAVERSE INFILTRATION / PHANTOM THIEVES)
          ========================================================================= */}
      {theme === 'persona' && (
        <section className="max-w-6xl mx-auto mb-6 space-y-3 font-['Space_Grotesk']">
          {/* Persona 5 Jagged Calling Card Header */}
          <div className="sao-panel p-4 border-2 border-[#e60012] bg-[#101015] relative shadow-[6px_6px_0px_#e60012]">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
              <div>
                <div className="inline-flex items-center gap-2 bg-[#e60012] text-white px-3 py-0.5 text-xs font-['Bebas_Neue'] tracking-widest uppercase">
                  <Flame size={14} />
                  <span>PHANTOM THIEVES // TARGET COGNITION: VIT EXCS</span>
                </div>
                <h1 className="text-2xl font-['Bebas_Neue'] tracking-wider text-white uppercase mt-1">
                  STEAL THE SEMESTER-I SGPA!
                </h1>
                <p className="text-[11px] font-mono text-white/60">
                  SECURITY LEVEL: <strong className="text-[#ffdd00]">12% (STEALTH)</strong> • CONFIDANT: <strong className="text-white">RANK 9</strong>
                </p>
              </div>

              {/* Action Badges */}
              <div className="flex items-center gap-2">
                <span className="bg-white text-black px-3 py-1 font-['Bebas_Neue'] text-sm tracking-widest shadow-[2px_2px_0px_#e60012]">
                  TAKE YOUR TIME
                </span>
                <span className="bg-[#e60012] text-white px-3 py-1 font-['Bebas_Neue'] text-sm tracking-widest shadow-[2px_2px_0px_#ffffff]">
                  ALL-OUT ATTACK!
                </span>
              </div>
            </div>

            {/* Persona 5 Calling Card Dropdown & Ribbon Tabs */}
            <div className="pt-3 border-t border-white/10 mt-3 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3">
              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="w-full sm:w-auto flex items-center justify-between gap-4 px-4 py-2 bg-black border-2 border-white text-white font-['Bebas_Neue'] text-sm tracking-wider uppercase shadow-[3px_3px_0px_#e60012] hover:bg-[#e60012] transition-colors"
                >
                  <span className="flex items-center gap-2">
                    <span className="text-[#ffdd00]">★</span>
                    <span>MISSION SELECTOR:</span> {activeTabObj.label}
                  </span>
                  <ChevronDown size={14} className={`transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {isDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="absolute left-0 mt-2 w-80 bg-black border-2 border-[#e60012] p-2 shadow-[6px_6px_0px_#ffffff] z-40 space-y-1.5"
                    >
                      <div className="text-xs font-['Bebas_Neue'] text-[#ffdd00] px-2 py-0.5 border-b border-[#e60012] tracking-widest">
                        ★ METAVERSE INFILTRATION ROUTES:
                      </div>
                      {NAV_TABS.map((tab) => (
                        <button
                          key={tab.id}
                          onClick={() => {
                            setActiveTab(tab.id);
                            setIsDropdownOpen(false);
                            store.addToast(`METAVERSE MISSION: ${tab.label.toUpperCase()}`);
                          }}
                          className={`w-full text-left px-3 py-2 text-sm font-['Bebas_Neue'] tracking-wider uppercase transition-all flex items-center justify-between ${
                            activeTab === tab.id
                              ? 'bg-[#e60012] text-white shadow-[2px_2px_0px_#ffffff]'
                              : 'text-white/80 hover:bg-white/10 hover:text-white'
                          }`}
                        >
                          <span>{tab.personaLabel}</span>
                          <span className="text-[#ffdd00]">GO!</span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Calling Card Ribbon Tags */}
              <div className="flex flex-wrap gap-2">
                {NAV_TABS.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setActiveTab(t.id)}
                    className={`px-3 py-1 text-xs font-['Bebas_Neue'] tracking-wider uppercase transition-all ${
                      activeTab === t.id
                        ? 'bg-[#e60012] text-white shadow-[2px_2px_0px_#ffffff] -skew-x-3'
                        : 'bg-black text-white/70 hover:text-white border border-white/30'
                    }`}
                  >
                    ★ {t.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          THEME 4: NIER // YORHA (POD 042 COMMAND ARCHIVE - WARM IVORY LIGHT THEME)
          ========================================================================= */}
      {theme === 'nier' && (
        <section className="max-w-6xl mx-auto mb-6 space-y-3 font-['Space_Mono']">
          <div className="sao-panel p-4 border-2 border-[#78644b] bg-[#d8d4c9] text-[#242422] relative shadow-[0_2px_12px_rgba(120,100,75,0.15)]">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 border-b border-[#78644b]/30 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded bg-[#78644b]/15 border border-[#78644b] flex items-center justify-center text-[#78644b]">
                  <BookOpen size={20} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-[#78644b] tracking-wider uppercase">[POD 042 // TACTICAL ARCHIVE]</span>
                    <span className="text-[10px] bg-[#3b6348]/15 text-[#286b40] px-1.5 py-0.2 rounded font-bold">STABLE</span>
                  </div>
                  <h1 className="text-lg font-bold text-[#242422] tracking-wide uppercase">
                    YoRHa FIELD COMMAND: EXCS DATA MATRIX
                  </h1>
                  <p className="text-[10px] text-[#242422]/60">RECORD NO. 11945 // BUNKER SYNC: OPTIMAL</p>
                </div>
              </div>

              {/* YoRHa HP & MP Meters */}
              <div className="w-full md:w-60 space-y-1.5 text-xs font-mono">
                <div>
                  <div className="flex justify-between text-[11px] mb-0.5">
                    <span className="text-[#286b40] font-bold flex items-center gap-1">
                      <Activity size={11} /> ATTENDANCE (HP)
                    </span>
                    <span className="font-bold text-[#242422]">{masterHP.toFixed(1)}%</span>
                  </div>
                  <div className="w-full h-2 bg-[#cfcbbf] rounded overflow-hidden border border-[#9c9586]">
                    <div 
                      className="h-full bg-[#3b6348] transition-all duration-500"
                      style={{ width: `${Math.min(masterHP, 100)}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-0.5">
                    <span className="text-[#325a7d] font-bold flex items-center gap-1">
                      <Sparkles size={11} /> TARGET SGPA (MP)
                    </span>
                    <span className="font-bold text-[#242422]">{masterMP.toFixed(2)} / 10.0</span>
                  </div>
                  <div className="w-full h-2 bg-[#cfcbbf] rounded overflow-hidden border border-[#9c9586]">
                    <div 
                      className="h-full bg-[#325a7d] transition-all duration-500"
                      style={{ width: `${Math.min((masterMP / 10) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* YoRHa Archive Dropdown & Military Tabs */}
            <div className="pt-3 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3">
              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="w-full sm:w-auto flex items-center justify-between gap-3 px-4 py-2 bg-[#cfcbbf] border-2 border-[#78644b] text-[#242422] font-mono text-xs shadow-sm hover:bg-[#78644b] hover:text-[#e4e1d8] transition-all"
                >
                  <span className="flex items-center gap-2 font-bold">
                    <BookOpen size={13} />
                    <span>POD 042 ARCHIVE:</span> {activeTabObj.label}
                  </span>
                  <ChevronDown size={14} className={`transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {isDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="absolute left-0 mt-2 w-72 bg-[#d8d4c9] border-2 border-[#78644b] p-2 shadow-xl z-40 space-y-1"
                    >
                      <div className="text-[10px] font-mono text-[#242422]/60 px-2 py-0.5 border-b border-[#78644b]/30 uppercase tracking-widest">
                        // YORHA CLASSIFIED SECTORS:
                      </div>
                      {NAV_TABS.map((tab) => (
                        <button
                          key={tab.id}
                          onClick={() => {
                            setActiveTab(tab.id);
                            setIsDropdownOpen(false);
                            store.addToast(`YORHA ARCHIVE: ${tab.label.toUpperCase()}`);
                          }}
                          className={`w-full text-left px-3 py-1.5 text-xs font-mono transition-all flex items-center justify-between ${
                            activeTab === tab.id
                              ? 'bg-[#78644b] text-[#e4e1d8] font-bold'
                              : 'text-[#242422]/80 hover:bg-[#78644b]/15 hover:text-[#242422]'
                          }`}
                        >
                          <span>{tab.nierLabel}</span>
                          <span className="text-[10px] opacity-70">[OPEN]</span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Quick NieR Tabs */}
              <div className="flex flex-wrap gap-1.5">
                {NAV_TABS.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setActiveTab(t.id)}
                    className={`px-3 py-1 text-xs font-mono transition-all border ${
                      activeTab === t.id
                        ? 'bg-[#78644b] text-[#e4e1d8] border-[#78644b] font-bold shadow-sm'
                        : 'bg-[#cfcbbf] text-[#242422]/70 hover:text-[#242422] border-[#9c9586]'
                    }`}
                  >
                    [{t.label.toUpperCase()}]
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          THEME 5: ZELDA // PURAH PAD (ANCIENT WARM PARCHMENT & ZONAI LIGHT THEME)
          ========================================================================= */}
      {theme === 'zonai' && (
        <section className="max-w-6xl mx-auto mb-6 space-y-3 font-['Share_Tech_Mono']">
          <div className="sao-panel p-4 border-2 border-[#007a82] bg-[#dfd8c7] text-[#1c2128] relative shadow-[0_2px_12px_rgba(0,122,130,0.15)] rounded-lg">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 border-b border-[#007a82]/30 pb-3">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[#007a82]/15 border-2 border-[#007a82] flex items-center justify-center text-[#007a82]">
                  <Compass size={20} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-[11px] font-bold text-[#007a82] tracking-wider uppercase">✦ PURAH PAD OS v2.4 // HYRULE SURVEY</span>
                    <span className="text-[10px] bg-[#007a82]/15 text-[#007a82] px-1.5 py-0.2 rounded font-bold">5 CELLS</span>
                  </div>
                  <h1 className="text-lg font-bold text-[#1c2128] tracking-wide uppercase font-['Orbitron']">
                    ZONAI ANCIENT ARCHIVE: EXCS
                  </h1>
                  <p className="text-[10px] text-[#1c2128]/60">KAMOTHE RESEARCH SHRINE // BATTERY FULL</p>
                </div>
              </div>

              {/* Zonai Meters */}
              <div className="w-full md:w-60 space-y-1.5 text-xs font-mono">
                <div>
                  <div className="flex justify-between text-[11px] mb-0.5">
                    <span className="text-[#236940] font-bold flex items-center gap-1">
                      <Activity size={11} /> ATTENDANCE HEALTH
                    </span>
                    <span className="font-bold text-[#1c2128]">{masterHP.toFixed(1)}%</span>
                  </div>
                  <div className="w-full h-2 bg-[#d2cab7] rounded-full overflow-hidden border border-[#a89d84]">
                    <div 
                      className="h-full bg-gradient-to-r from-[#236940] to-[#3a9660] transition-all duration-500 rounded-full"
                      style={{ width: `${Math.min(masterHP, 100)}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-0.5">
                    <span className="text-[#007a82] font-bold flex items-center gap-1">
                      <Sparkles size={11} /> SGPA MAGIC POWER
                    </span>
                    <span className="font-bold text-[#1c2128]">{masterMP.toFixed(2)} / 10.0</span>
                  </div>
                  <div className="w-full h-2 bg-[#d2cab7] rounded-full overflow-hidden border border-[#a89d84]">
                    <div 
                      className="h-full bg-gradient-to-r from-[#007a82] to-[#28a7b0] transition-all duration-500 rounded-full"
                      style={{ width: `${Math.min((masterMP / 10) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Dropdown & Rune Pills */}
            <div className="pt-3 flex flex-col sm:flex-row justify-between items-stretch sm:items-center gap-3">
              <div className="relative">
                <button
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  className="w-full sm:w-auto flex items-center justify-between gap-3 px-4 py-2 bg-[#d2cab7] border-2 border-[#007a82] text-[#1c2128] font-mono text-xs rounded shadow-sm hover:bg-[#007a82] hover:text-[#eae5d7] transition-all"
                >
                  <span className="flex items-center gap-2 font-bold">
                    <Compass size={13} />
                    <span>PURAH PAD RUNE:</span> {activeTabObj.label}
                  </span>
                  <ChevronDown size={14} className={`transition-transform duration-200 ${isDropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                <AnimatePresence>
                  {isDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="absolute left-0 mt-2 w-72 bg-[#dfd8c7] border-2 border-[#007a82] p-2 shadow-xl z-40 space-y-1 rounded"
                    >
                      <div className="text-[10px] font-mono text-[#1c2128]/60 px-2 py-0.5 border-b border-[#007a82]/30 uppercase tracking-widest">
                        ✦ ANCIENT SHEIKAH RUNES:
                      </div>
                      {NAV_TABS.map((tab) => (
                        <button
                          key={tab.id}
                          onClick={() => {
                            setActiveTab(tab.id);
                            setIsDropdownOpen(false);
                            store.addToast(`ZONAI RUNE: ${tab.label.toUpperCase()}`);
                          }}
                          className={`w-full text-left px-3 py-1.5 text-xs font-mono transition-all flex items-center justify-between rounded ${
                            activeTab === tab.id
                              ? 'bg-[#007a82] text-[#eae5d7] font-bold'
                              : 'text-[#1c2128]/80 hover:bg-[#007a82]/15 hover:text-[#1c2128]'
                          }`}
                        >
                          <span>{tab.zonaiLabel}</span>
                          <span className="text-[10px] opacity-70">✦ RUN</span>
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Quick Rune Pills */}
              <div className="flex flex-wrap gap-1.5">
                {NAV_TABS.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setActiveTab(t.id)}
                    className={`px-3 py-1 text-xs font-mono transition-all border rounded-full ${
                      activeTab === t.id
                        ? 'bg-[#007a82] text-[#eae5d7] border-[#007a82] font-bold shadow-sm'
                        : 'bg-[#d2cab7] text-[#1c2128]/70 hover:text-[#1c2128] border-[#a89d84]'
                    }`}
                  >
                    ✦ {t.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          MAIN CONTENT AREA (LAYOUT SPLIT FOR CYBERPUNK VS CENTERED FOR SAO/PERSONA)
          ========================================================================= */}
      <div className="max-w-6xl mx-auto z-10 relative">
        {theme === 'cyberpunk' ? (
          /* CYBERPUNK 2077 DUAL-COLUMN SPLIT GRID */
          <div className="flex flex-col lg:flex-row gap-6">
            {/* Left Netrunner Command Rail */}
            <aside aria-label="Cyberdeck Hardware Rail" className="w-full lg:w-64 space-y-4">
              <div className="sao-panel p-3 border border-[#fcee0a]/60 bg-black/90 font-mono text-xs">
                <div className="text-[10px] text-[#fcee0a] border-b border-[#fcee0a]/30 pb-1 mb-2 font-bold uppercase tracking-widest flex items-center justify-between">
                  <span>// CYBERDECK RAIL</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#fcee0a] animate-ping" />
                </div>
                <div className="space-y-2 text-[11px] text-white/80">
                  <div>
                    <span className="text-[#fcee0a]">DECK:</span> Militech Paraline Mk.4
                  </div>
                  <div>
                    <span className="text-[#fcee0a]">OPTICS:</span> Kiroshi Optics v3.1
                  </div>
                  <div>
                    <span className="text-[#fcee0a]">SANDEVISTAN:</span> OVERCLOCKED
                  </div>
                </div>

                <div className="mt-3 pt-2 border-t border-[#fcee0a]/30 space-y-1.5">
                  <button 
                    onClick={() => store.addToast('ICE REINFORCED: +40% FIREWALL')}
                    className="w-full py-1 text-[10px] bg-[#fcee0a]/10 hover:bg-[#fcee0a] text-[#fcee0a] hover:text-black border border-[#fcee0a] transition-colors uppercase font-bold"
                  >
                    &gt; INJECT ICE
                  </button>
                  <button 
                    onClick={() => store.addToast('RAM OVERCLOCK: BUFFER BOOSTED')}
                    className="w-full py-1 text-[10px] bg-[#00f0ff]/10 hover:bg-[#00f0ff] text-[#00f0ff] hover:text-black border border-[#00f0ff] transition-colors uppercase font-bold"
                  >
                    &gt; OVERCLOCK CPU
                  </button>
                </div>
              </div>

              {/* Terminal Log Stream */}
              <div className="sao-panel p-3 border border-white/20 bg-black/80 font-mono text-[10px] space-y-1 text-white/60">
                <div className="text-[#00f0ff] font-bold pb-1 border-b border-white/10 uppercase">
                  // DAEMON STREAM:
                </div>
                <p>&gt; sys_init: OK</p>
                <p>&gt; vit_excs_link: ESTABLISHED</p>
                <p>&gt; theory_credits: 13 / 13</p>
                <p className="text-[#fcee0a] animate-pulse">&gt; ready_for_command_</p>
              </div>
            </aside>

            {/* Right Main Content */}
            <main className="flex-1 min-w-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${activeTab}-${theme}`}
                  initial={{ opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                >
                  {activeTab === 'dashboard' && <LiveHUD store={store} />}
                  {activeTab === 'attendance' && <AttendanceEngine store={store} />}
                  {activeTab === 'predictor' && <BreachProtocol store={store} subjects={store.subjects} />}
                  {activeTab === 'calendar' && <WinterArc store={store} />}
                </motion.div>
              </AnimatePresence>
            </main>
          </div>
        ) : (
          /* SAO & PERSONA CENTERED / SLANTED FULL-WIDTH LAYOUT */
          <main className="w-full">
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
        )}
      </div>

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
      <RadialMenu setActiveTab={setActiveTab} theme={theme} />

      {/* FOOTER STATUS STAMP */}
      <footer className="max-w-6xl mx-auto pt-10 pb-6 text-center text-[10px] font-mono text-white/30 tracking-widest uppercase border-t border-sao-border/40 flex flex-col sm:flex-row justify-between items-center gap-2">
        <div>VIT EXCS SEM-I // ACADEMIC SURVIVAL-HUD v2.5</div>
        <div className="flex items-center gap-2">
          <span>ACTIVE UNIVERSE: <strong className="text-white/70">{activeSkinObj.name}</strong></span>
          <span>•</span>
          <span>FONT STACK: <strong className="text-white/70">{activeSkinObj.font}</strong></span>
        </div>
      </footer>
    </div>
  );
}