import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Crosshair, Target, Calendar, Terminal, Zap, Shield, Flame } from 'lucide-react';

export default function RadialMenu({ setActiveTab, theme = 'sao' }) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', icon: <Terminal size={18} />, label: 'Overview' },
    { id: 'attendance', icon: <Target size={18} />, label: 'Attendance' },
    { id: 'predictor', icon: <Crosshair size={18} />, label: 'CGPA' },
    { id: 'calendar', icon: <Calendar size={18} />, label: 'Winter Arc' }
  ];

  // Theme-specific hub styling
  let hubStyle = 'bg-sao-purple text-sao-bg shadow-[0_0_15px_rgba(216,180,254,0.4)] border-sao-blue';
  let HubIcon = Shield;
  let hubBadge = 'SAO';

  if (theme === 'cyberpunk' || theme === 'netrunner') {
    hubStyle = 'bg-[#fcee0a] text-black shadow-[0_0_15px_rgba(252,238,10,0.5)] border-black';
    HubIcon = Zap;
    hubBadge = 'NET';
  } else if (theme === 'persona' || theme === 'phantom') {
    hubStyle = 'bg-[#e60012] text-white shadow-[0_0_15px_rgba(230,0,18,0.6)] border-white';
    HubIcon = Flame;
    hubBadge = '★ P5';
  } else if (theme === 'chaldea' || theme === 'nier') {
    hubStyle = 'bg-[#1d4ed8] text-white shadow-[0_0_15px_rgba(29,78,216,0.4)] border-[#0284c7]';
    HubIcon = Shield;
    hubBadge = 'ARC';
  } else if (theme === 'valley' || theme === 'zonai') {
    hubStyle = 'bg-[#15803d] text-white shadow-[0_0_15px_rgba(21,128,61,0.4)] border-[#b45309]';
    HubIcon = Zap;
    hubBadge = 'VAL';
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      
      {/* Orbital Menu Items (Quarter Circle Math) */}
      <AnimatePresence>
        {isOpen && menuItems.map((item, index) => {
          // Angle from 0 (straight up) to 90 (straight left)
          const angle = index * (90 / (menuItems.length - 1)); 
          const radian = (angle * Math.PI) / 180;
          const radius = 105; 
          
          const x = -Math.sin(radian) * radius; 
          const y = -Math.cos(radian) * radius; 

          return (
            <motion.button
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setIsOpen(false);
              }}
              initial={{ opacity: 0, x: 0, y: 0, scale: 0 }}
              animate={{ opacity: 1, x, y, scale: 1 }}
              exit={{ opacity: 0, x: 0, y: 0, scale: 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 20, delay: index * 0.04 }}
              className={`absolute top-1 left-1 w-11 h-11 rounded-full flex items-center justify-center font-mono text-xs transition-transform hover:scale-110 ${
                theme === 'cyberpunk' || theme === 'netrunner'
                  ? 'bg-black text-[#fcee0a] border-2 border-[#fcee0a] shadow-[0_0_10px_rgba(252,238,10,0.4)]'
                  : theme === 'persona' || theme === 'phantom'
                  ? 'bg-black text-[#e60012] border-2 border-[#e60012] shadow-[0_0_10px_rgba(230,0,18,0.5)]'
                  : theme === 'chaldea' || theme === 'nier'
                  ? 'bg-white text-[#0f172a] border-2 border-[#1d4ed8] shadow-[0_2px_10px_rgba(29,78,216,0.25)]'
                  : theme === 'valley' || theme === 'zonai'
                  ? 'bg-[#ece4d5] text-[#261c14] border-2 border-[#15803d] shadow-[0_2px_10px_rgba(21,128,61,0.25)]'
                  : 'bg-sao-surface text-sao-blue border border-sao-blue shadow-[0_0_10px_rgba(147,197,253,0.3)]'
              }`}
              title={item.label}
            >
              {item.icon}
            </motion.button>
          );
        })}
      </AnimatePresence>

      {/* Main Bottom-Right Hub */}
      <motion.button 
        onClick={() => setIsOpen(!isOpen)}
        className={`w-14 h-14 rounded-full flex flex-col items-center justify-center relative z-10 border-2 ${hubStyle}`}
        whileHover={{ scale: 1.08 }}
        whileTap={{ scale: 0.94 }}
        title="Quick Tactical Hub"
      >
        <HubIcon size={18} className="animate-pulse" />
        <span className="text-[8px] font-mono font-bold tracking-tighter mt-0.5">{hubBadge}</span>
      </motion.button>
    </div>
  );
}