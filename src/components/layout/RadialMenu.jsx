import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Crosshair, Target, Calendar, Terminal } from 'lucide-react';

export default function RadialMenu({ setActiveTab }) {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', icon: <Terminal size={20} />, label: 'Overview' },
    { id: 'attendance', icon: <Target size={20} />, label: 'Attendance' },
    { id: 'predictor', icon: <Crosshair size={20} />, label: 'CGPA' },
    { id: 'calendar', icon: <Calendar size={20} />, label: 'Winter Arc' }
  ];

  return (
    <div className="fixed bottom-8 right-8 z-50">
      
      {/* Orbital Menu Items (Quarter Circle Math) */}
      <AnimatePresence>
        {isOpen && menuItems.map((item, index) => {
          // Angle from 0 (straight up) to 90 (straight left)
          const angle = index * (90 / (menuItems.length - 1)); 
          const radian = (angle * Math.PI) / 180;
          const radius = 110; 
          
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
              transition={{ type: "spring", stiffness: 260, damping: 20, delay: index * 0.05 }}
              className="absolute top-2 left-2 w-12 h-12 rounded-full bg-sao-surface text-sao-blue border border-sao-blue flex items-center justify-center shadow-[0_0_10px_rgba(147,197,253,0.3)] hover:bg-sao-blue hover:text-sao-bg transition-colors"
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
        className="w-16 h-16 rounded-full bg-sao-purple text-sao-bg flex items-center justify-center shadow-[0_0_15px_rgba(216,180,254,0.4)] relative z-10"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <div className="w-6 h-6 rounded-full border-[3px] border-sao-bg opacity-80" />
      </motion.button>
    </div>
  );
}