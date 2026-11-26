import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AttendanceEngine from './components/attendance/AttendanceEngine';
import LiveHUD from './components/dashboard/LiveHUD';
import BreachProtocol from './components/predictor/BreachProtocol';
import WinterArc from './components/calendar/WinterArc';
import { UserProfileModal, ContactDevModal, SuggestionBoxModal } from './components/layout/NavbarModals';
import ThemeAtmosphere from './components/layout/ThemeAtmosphere';
import { useYuiStore } from './logic/store';
import { calculateProjectedSGPA } from './logic/grading';
import { 
  Sparkles, 
  Terminal, 
  Shield, 
  Cpu, 
  Zap, 
  Target, 
  Crosshair, 
  Calendar, 
  Flame,
  Activity,
  BookOpen,
  Compass,
  User,
  Lightbulb
} from 'lucide-react';

const SKINS = [
  {
    id: 'sao',
    name: 'AINCRAD // CLASSIC',
    short: 'AINCRAD',
    font: 'Orbitron',
    color: '#93c5fd',
    accentBorder: 'border-blue-400/50',
    icon: Shield,
    isLight: false,
    desc: 'VRMMO Floating Crystal Terminal (Dark)'
  },
  {
    id: 'cyberpunk',
    name: 'NETRUNNER // 2077',
    short: 'NETRUNNER',
    font: 'Chakra Petch',
    color: '#fcee0a',
    accentBorder: 'border-yellow-400/70',
    icon: Cpu,
    isLight: false,
    desc: 'Netrunner Cyberdeck Split Terminal (Dark)'
  },
  {
    id: 'persona',
    name: 'PHANTOM // METAVERSE',
    short: 'PHANTOM',
    font: 'Bebas Neue',
    color: '#e60012',
    accentBorder: 'border-red-600/70',
    icon: Flame,
    isLight: false,
    desc: 'Phantom Thieves Slanted Comic UI (Dark)'
  },
  {
    id: 'chaldea',
    name: 'CHALDEA // ARCTIC ☼',
    short: 'CHALDEA ☼',
    font: 'Orbitron',
    color: '#1d4ed8',
    accentBorder: 'border-blue-700/70',
    icon: BookOpen,
    isLight: true,
    desc: 'Arctic Observatory Frost Terminal (Cool Light)'
  },
  {
    id: 'valley',
    name: 'VALLEY // CODEX ☼',
    short: 'VALLEY ☼',
    font: 'Space Grotesk',
    color: '#15803d',
    accentBorder: 'border-emerald-700/70',
    icon: Compass,
    isLight: true,
    desc: 'Windship Airway Vintage Linen Codex (Warm Light)'
  }
];

const NAV_TABS = [
  { 
    id: 'dashboard', 
    label: 'Overview', 
    saoLabel: '⚔️ [01] MAIN HUD',
    cyberLabel: '[RAM 2] OVERVIEW.exe',
    personaLabel: '★ [01] HEIST OVERVIEW',
    chaldeaLabel: '◈ [01] SECTOR OVERVIEW',
    valleyLabel: '✦ [01] CODEX OVERVIEW',
    icon: Terminal
  },
  { 
    id: 'attendance', 
    label: 'Attendance', 
    saoLabel: '🛡️ [02] ATTENDANCE & LABS',
    cyberLabel: '[RAM 4] ATTENDANCE.sh',
    personaLabel: '★ [02] ATTENDANCE TRIAL',
    chaldeaLabel: '◈ [02] ATTENDANCE RADAR',
    valleyLabel: '✦ [02] ATTENDANCE LOG',
    icon: Target
  },
  { 
    id: 'predictor', 
    label: 'CGPA', 
    saoLabel: '🎯 [03] BREACH PROTOCOL (SGPA)',
    cyberLabel: '[RAM 6] SGPA_PREDICTOR.bin',
    personaLabel: '★ [03] ALL-OUT ATTACK SGPA',
    chaldeaLabel: '◈ [03] SAFE-LINE BREACH',
    valleyLabel: '✦ [03] SGPA SAFE-LINE',
    icon: Crosshair
  },
  { 
    id: 'calendar', 
    label: 'Winter Arc', 
    saoLabel: '❄️ [04] WINTER ARC SUITE',
    cyberLabel: '[RAM 2] WINTER_ARC.bat',
    personaLabel: '★ [04] VELVET ROOM ARC',
    chaldeaLabel: '◈ [04] ARCTIC TRAINING ARC',
    valleyLabel: '✦ [04] VALLEY TRAINING',
    icon: Calendar
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [theme, setTheme] = useState(() => {
    try {
      let saved = localStorage.getItem('yui_theme') || 'sao';
      if (saved === 'nier') saved = 'chaldea';
      if (saved === 'zonai') saved = 'valley';
      return saved;
    } catch {
      return 'sao';
    }
  });

  // Modals state
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isSuggestionsOpen, setIsSuggestionsOpen] = useState(false);

  // Read saved user name for compact navbar badge
  const [cadetName, setCadetName] = useState(() => {
    try {
      const p = localStorage.getItem('yui_user_profile');
      if (p) return JSON.parse(p).name || 'Cadet';
    } catch {
      // Fallback
    }
    return 'Cadet Aruhaya';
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
      // Storage unavailable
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
      className="app-container w-full min-h-screen p-2.5 sm:p-5 md:p-8 lg:p-10 relative overflow-x-hidden transition-all duration-500 ease-out"
    >
      {/* THEME-SPECIFIC AMBIENT BACKGROUND & PARTICLES */}
      <ThemeAtmosphere theme={theme} />

      {/* =========================================================================
          TOP UNIVERSE NAVBAR: SKIN SELECTOR & INTEGRATED USER/DEV/SUGGESTION CONTROLS
          ========================================================================= */}
      <header className={`sticky top-0 z-50 mb-5 sm:mb-6 w-full ${theme === 'cyberpunk' ? 'max-w-7xl' : 'max-w-6xl'} mx-auto backdrop-blur-none`}>
        <div className="sao-panel p-2.5 sm:p-3 flex flex-wrap justify-between items-center gap-2.5 sm:gap-3">
          
          {/* Brand & Engine Indicator */}
          <div className="flex items-center gap-2 min-w-0">
            <span className="w-2 h-2 rounded-full bg-sao-accent animate-ping shrink-0" />
            <div className="min-w-0">
              <span className="theme-nav-title text-[10px] sm:text-[11px] font-mono tracking-wider uppercase block truncate">
                PROJECT YUI // <strong className="theme-nav-badge font-bold">{activeSkinObj.name}</strong>
              </span>
            </div>
          </div>

          {/* Center: Skin Switcher Pills */}
          <nav 
            aria-label="Universal Skin Switcher" 
            className="skin-nav-container flex items-center gap-1 sm:gap-1.5 p-1 rounded-lg border overflow-x-auto max-w-full"
          >
            <div className="hidden xl:flex items-center gap-1 px-1.5 text-[10px] font-mono tracking-widest border-r border-sao-border mr-1 opacity-60">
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
                  className={`skin-nav-btn shrink-0 flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1 text-xs font-mono tracking-wider uppercase transition-all duration-300 rounded ${
                    isActive
                      ? 'active font-bold border shadow-sm'
                      : 'border border-transparent'
                  }`}
                  style={{
                    borderColor: isActive ? s.color : 'transparent',
                    boxShadow: isActive ? `0 0 10px ${s.color}35` : 'none'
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

          {/* Right: User Login, Suggestions & Contact Dev Action Controls */}
          <div className="flex items-center gap-1.5 shrink-0">
            {/* 1. User Profile / Login Button */}
            <button
              onClick={() => setIsProfileOpen(true)}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sao-surface border border-sao-border text-xs font-mono text-sao-blue hover:border-sao-blue transition-colors shadow-sm"
              title="Cadet Login & Profile Parameters"
            >
              <User size={13} />
              <span className="hidden md:inline font-bold truncate max-w-[110px]">{cadetName}</span>
              <span className="md:hidden font-bold">LOGIN</span>
            </button>

            {/* 2. Suggestions Box Button */}
            <button
              onClick={() => setIsSuggestionsOpen(true)}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sao-surface border border-sao-border text-xs font-mono text-sao-mint hover:border-sao-mint transition-colors shadow-sm"
              title="Community & Feature Suggestions Box"
            >
              <Lightbulb size={13} />
              <span className="hidden sm:inline font-bold">IDEAS</span>
            </button>

            {/* 3. Contact Dev Button */}
            <button
              onClick={() => setIsContactOpen(true)}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-sao-surface border border-sao-border text-xs font-mono text-sao-purple hover:border-sao-purple transition-colors shadow-sm"
              title="Contact Lead Developer Directly"
            >
              <Terminal size={13} />
              <span className="hidden sm:inline font-bold">DEV</span>
            </button>
          </div>
        </div>
      </header>

      {/* =========================================================================
          THEME 1: SAO (SWORD ART ONLINE: AINCRAD VRMMO FLOATING CRYSTAL HUD)
          ========================================================================= */}
      {theme === 'sao' && (
        <section className="max-w-6xl mx-auto mb-8 space-y-4">
          {/* Symmetrical Floating Crystal Header */}
          <div className="sao-panel p-5 rounded-2xl relative overflow-hidden border border-blue-400/40">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              
              {/* Player Avatar & Guild Status */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-sao-blue/20 border border-sao-blue flex items-center justify-center text-sao-blue shadow-[0_0_12px_rgba(147,197,253,0.3)] shrink-0">
                  <Shield size={24} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono font-bold text-sao-blue tracking-wider">[BEATER // LVL 78]</span>
                    <span className="text-[10px] bg-sao-mint/20 text-sao-mint px-2 py-0.5 rounded font-mono font-bold">ONLINE</span>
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

          {/* SAO Floating Crystal Navigation Bar (Single, Intuitive Primary Navigation) */}
          <div className="flex flex-wrap justify-center sm:justify-start items-center gap-2">
            {NAV_TABS.map((t) => {
              const Icon = t.icon;
              const isActive = activeTab === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setActiveTab(t.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-mono transition-all duration-300 ${
                    isActive
                      ? 'bg-sao-blue text-sao-bg font-bold shadow-[0_0_15px_#93c5fd]'
                      : 'bg-sao-surface text-white/70 hover:text-white border border-sao-border hover:border-sao-blue/50'
                  }`}
                >
                  <Icon size={14} />
                  <span>{t.saoLabel}</span>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* =========================================================================
          THEME 2: CYBERPUNK 2077 (NETRUNNER DUAL-COLUMN CYBERDECK OS)
          ========================================================================= */}
      {theme === 'cyberpunk' && (
        <section className="max-w-7xl mx-auto mb-6 space-y-3 font-['Chakra_Petch']">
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

            {/* Netrunner Cyberdeck Daemon Execution Tabs Bar */}
            <div className="pt-3 flex flex-wrap gap-2">
              {NAV_TABS.map((t) => {
                const Icon = t.icon;
                const isActive = activeTab === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setActiveTab(t.id)}
                    className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-mono uppercase tracking-wider border transition-all duration-200 ${
                      isActive
                        ? 'bg-[#fcee0a] text-black border-[#fcee0a] font-bold shadow-[0_0_12px_rgba(252,238,10,0.5)]'
                        : 'bg-black text-white/70 hover:text-white border-white/20 hover:border-[#fcee0a]/50'
                    }`}
                  >
                    <Icon size={13} />
                    <span>{t.cyberLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          THEME 3: PERSONA 5 (METAVERSE INFILTRATION / PHANTOM THIEVES)
          ========================================================================= */}
      {theme === 'persona' && (
        <section className="max-w-6xl mx-auto mb-6 space-y-3 font-['Space_Grotesk']">
          {/* Persona 5 Jagged Calling Card Header (-1.5deg slant) */}
          <div className="sao-panel p-4 sm:p-5 border-2 border-[#e60012] bg-[#101015] relative shadow-[6px_6px_0px_#e60012] -rotate-0.5 transition-transform hover:rotate-0">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3">
              <div>
                <div className="inline-flex items-center gap-2 bg-[#e60012] text-white px-3 py-0.5 text-xs font-['Bebas_Neue'] tracking-widest uppercase shadow-[2px_2px_0px_#ffffff]">
                  <Flame size={14} />
                  <span>PHANTOM THIEVES // TARGET COGNITION: VIT EXCS</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-['Bebas_Neue'] tracking-wider text-white uppercase mt-1">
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
                <span className="bg-[#e60012] text-white px-3 py-1 font-['Bebas_Neue'] text-sm tracking-widest shadow-[2px_2px_0px_#ffffff] animate-bounce">
                  ALL-OUT ATTACK!
                </span>
              </div>
            </div>

            {/* Slanted Calling Card Ribbon Mission Tabs */}
            <div className="pt-3 border-t border-white/10 mt-3 flex flex-wrap gap-2">
              {NAV_TABS.map((t) => {
                const isActive = activeTab === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setActiveTab(t.id)}
                    className={`px-4 py-1.5 text-xs font-['Bebas_Neue'] tracking-wider uppercase transition-all duration-200 ${
                      isActive
                        ? 'bg-[#e60012] text-white shadow-[3px_3px_0px_#ffffff] -skew-x-6 scale-105'
                        : 'bg-black text-white/70 hover:text-white border border-white/30 hover:border-[#e60012]'
                    }`}
                  >
                    {t.personaLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          THEME 4: CHALDEA // ARCTIC (SHEBA OBSERVATION FACILITY - COOL FROST LIGHT)
          ========================================================================= */}
      {theme === 'chaldea' && (
        <section className="max-w-6xl mx-auto mb-6 space-y-3 font-['Orbitron']">
          <div className="sao-panel p-4 border-2 border-[#1d4ed8] bg-white text-[#0f172a] relative shadow-[0_4px_16px_rgba(29,78,216,0.12)] rounded-lg">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 border-b border-[#1d4ed8]/20 pb-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-lg bg-[#1d4ed8]/10 border border-[#1d4ed8] flex items-center justify-center text-[#1d4ed8] shrink-0">
                  <BookOpen size={20} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[11px] font-bold text-[#1d4ed8] tracking-wider uppercase">[CHALDEAS // ARCTIC OBSERVATORY]</span>
                    <span className="text-[10px] bg-[#1d4ed8]/10 text-[#1d4ed8] px-1.5 py-0.2 rounded font-bold">LAT: 71°N // -42°C DOME</span>
                  </div>
                  <h1 className="text-base sm:text-lg font-bold text-[#0f172a] tracking-wide uppercase truncate">
                    HUMANITY OBSERVATION ENGINE: EXCS
                  </h1>
                  <p className="text-[10px] text-[#475569] font-mono">SHEBA OBSERVATION SYSTEM // SECTOR 74: SYNCHRONIZED</p>
                </div>
              </div>

              {/* Arctic Telemetry Meters */}
              <div className="w-full md:w-60 space-y-1.5 text-xs font-mono shrink-0">
                <div>
                  <div className="flex justify-between text-[11px] mb-0.5">
                    <span className="text-[#059669] font-bold flex items-center gap-1">
                      <Activity size={11} /> ATTENDANCE (HP)
                    </span>
                    <span className="font-bold text-[#0f172a]">{masterHP.toFixed(1)}%</span>
                  </div>
                  <div className="w-full h-2 bg-[#f1f5f9] rounded-full overflow-hidden border border-[#cbd5e1]">
                    <div 
                      className="h-full bg-gradient-to-r from-[#059669] to-[#10b981] transition-all duration-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.3)]"
                      style={{ width: `${Math.min(masterHP, 100)}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-0.5">
                    <span className="text-[#1d4ed8] font-bold flex items-center gap-1">
                      <Sparkles size={11} /> TARGET SGPA (MP)
                    </span>
                    <span className="font-bold text-[#0f172a]">{masterMP.toFixed(2)} / 10.0</span>
                  </div>
                  <div className="w-full h-2 bg-[#f1f5f9] rounded-full overflow-hidden border border-[#cbd5e1]">
                    <div 
                      className="h-full bg-gradient-to-r from-[#1d4ed8] to-[#0284c7] transition-all duration-500 rounded-full shadow-[0_0_8px_rgba(29,78,216,0.3)]"
                      style={{ width: `${Math.min((masterMP / 10) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Arctic Observatory Sector Tabs */}
            <div className="pt-3 flex flex-wrap gap-2">
              {NAV_TABS.map((t) => {
                const Icon = t.icon;
                const isActive = activeTab === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setActiveTab(t.id)}
                    className={`flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-mono transition-all border rounded ${
                      isActive
                        ? 'bg-[#1d4ed8] text-white border-[#1d4ed8] font-bold shadow-sm'
                        : 'bg-[#f8fafc] text-[#334155] hover:text-[#0f172a] border-[#cbd5e1] hover:border-[#1d4ed8]'
                    }`}
                  >
                    <Icon size={13} />
                    <span>{t.chaldeaLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          THEME 5: VALLEY // WIND CODEX (AIRWAY LOGBOOK - WARM VINTAGE LINEN LIGHT)
          ========================================================================= */}
      {theme === 'valley' && (
        <section className="max-w-6xl mx-auto mb-6 space-y-3 font-['Space_Grotesk']">
          <div className="sao-panel p-4 border-2 border-[#15803d] bg-[#ece3d4] text-[#261c14] relative shadow-[0_4px_16px_rgba(21,128,61,0.12)] rounded-lg">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-3 border-b border-[#15803d]/20 pb-3">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 rounded-full bg-[#15803d]/15 border-2 border-[#15803d] flex items-center justify-center text-[#15803d] shrink-0">
                  <Compass size={20} className="animate-propeller" />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-[11px] font-bold text-[#15803d] tracking-wider uppercase">✦ VALLEY AIRSHIP FLEET // FLIGHT LOG</span>
                    <span className="text-[10px] bg-[#15803d]/15 text-[#15803d] px-1.5 py-0.2 rounded font-bold">14 KNOTS WIND • ALT: 2,400M</span>
                  </div>
                  <h1 className="text-base sm:text-lg font-bold text-[#261c14] tracking-wide uppercase truncate">
                    GUNSHIP AIRWAY NAVIGATION CODEX: EXCS
                  </h1>
                  <p className="text-[10px] text-[#574332] font-mono">VALLEY OF THE WIND AIRWAY // PROPELLERS: 100% THRUST</p>
                </div>
              </div>

              {/* Valley Gauges */}
              <div className="w-full md:w-60 space-y-1.5 text-xs font-mono shrink-0">
                <div>
                  <div className="flex justify-between text-[11px] mb-0.5">
                    <span className="text-[#15803d] font-bold flex items-center gap-1">
                      <Activity size={11} /> ATTENDANCE LEVEL
                    </span>
                    <span className="font-bold text-[#261c14]">{masterHP.toFixed(1)}%</span>
                  </div>
                  <div className="w-full h-2 bg-[#ded4c1] rounded-full overflow-hidden border border-[#b8a892]">
                    <div 
                      className="h-full bg-gradient-to-r from-[#15803d] to-[#22c55e] transition-all duration-500 rounded-full shadow-[0_0_8px_rgba(34,197,94,0.3)]"
                      style={{ width: `${Math.min(masterHP, 100)}%` }}
                    />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] mb-0.5">
                    <span className="text-[#b45309] font-bold flex items-center gap-1">
                      <Sparkles size={11} /> TARGET SGPA POWER
                    </span>
                    <span className="font-bold text-[#261c14]">{masterMP.toFixed(2)} / 10.0</span>
                  </div>
                  <div className="w-full h-2 bg-[#ded4c1] rounded-full overflow-hidden border border-[#b8a892]">
                    <div 
                      className="h-full bg-gradient-to-r from-[#b45309] to-[#f59e0b] transition-all duration-500 rounded-full shadow-[0_0_8px_rgba(245,158,11,0.3)]"
                      style={{ width: `${Math.min((masterMP / 10) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Codex Airway Tabs */}
            <div className="pt-3 flex flex-wrap gap-2">
              {NAV_TABS.map((t) => {
                const isActive = activeTab === t.id;
                return (
                  <button
                    key={t.id}
                    onClick={() => setActiveTab(t.id)}
                    className={`px-3.5 py-1.5 text-xs font-mono transition-all border rounded-full ${
                      isActive
                        ? 'bg-[#15803d] text-white border-[#15803d] font-bold shadow-sm'
                        : 'bg-[#ded4c1] text-[#382a1d] hover:text-[#15803d] border-[#b8a892]'
                    }`}
                  >
                    {t.valleyLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* =========================================================================
          MAIN CONTENT AREA (LAYOUT SPLIT FOR CYBERPUNK VS CENTERED FOR OTHER SKINS)
          ========================================================================= */}
      <div className={`${theme === 'cyberpunk' ? 'max-w-7xl' : 'max-w-6xl'} mx-auto z-10 relative`}>
        {theme === 'cyberpunk' ? (
          /* CYBERPUNK 2077 DUAL-COLUMN SPLIT GRID (STACKS ON MOBILE/TABLET, SIDE-BY-SIDE ON DESKTOP) */
          <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
            {/* Left Netrunner Command Rail */}
            <aside aria-label="Cyberdeck Hardware Rail" className="w-full lg:w-64 space-y-3 sm:space-y-4 shrink-0">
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
          /* SAO, PERSONA, CHALDEA & VALLEY FULL-WIDTH STRUCTURED LAYOUTS */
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

      {/* MODALS (MOUNTED AT ROOT Z-50, NEVER COVERED BY LOWER DASHBOARD) */}
      <UserProfileModal
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        store={store}
        onProfileUpdate={(name) => setCadetName(name)}
      />
      <ContactDevModal
        isOpen={isContactOpen}
        onClose={() => setIsContactOpen(false)}
        store={store}
      />
      <SuggestionBoxModal
        isOpen={isSuggestionsOpen}
        onClose={() => setIsSuggestionsOpen(false)}
        store={store}
      />

      {/* FOOTER STATUS STAMP */}
      <footer className="max-w-6xl mx-auto pt-8 pb-6 text-center text-[10px] font-mono text-sao-text/40 tracking-widest uppercase border-t border-sao-border/40 flex flex-col sm:flex-row justify-between items-center gap-2">
        <div>VIT EXCS SEM-I // ACADEMIC SURVIVAL-HUD v2.8</div>
        <div className="flex items-center gap-2 flex-wrap justify-center">
          <span>ACTIVE UNIVERSE: <strong className="text-sao-text/80">{activeSkinObj.name}</strong></span>
          <span>•</span>
          <span>FONT STACK: <strong className="text-sao-text/80">{activeSkinObj.font}</strong></span>
        </div>
      </footer>
    </div>
  );
}
