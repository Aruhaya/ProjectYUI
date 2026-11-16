export default function HolidayMatrix({ holidays, setHolidays }) {
  const days = Array.from({ length: 30 }, (_, i) => i);

  const toggleHoliday = (dayIndex) => {
    if (holidays.includes(dayIndex)) {
      setHolidays(holidays.filter(d => d !== dayIndex));
    } else {
      setHolidays([...holidays, dayIndex]);
    }
  };

  return (
    <div className="sao-panel p-6 mt-6">
      <h3 className="text-xl font-bold text-sao-text mb-4 border-b border-sao-border pb-2">30-DAY OVERRIDE MATRIX</h3>
      <p className="text-xs font-mono text-sao-text/50 mb-4">Select nodes to flag as holidays/vacations. Daily attendance prompts will be suspended on these days.</p>
      
      <div className="grid grid-cols-10 gap-2 md:gap-4">
        {days.map(day => {
          const isHoliday = holidays.includes(day);
          return (
            <button
              key={day}
              onClick={() => toggleHoliday(day)}
              className={`w-full aspect-square rounded-full flex items-center justify-center text-xs font-mono transition-all duration-300 ${
                isHoliday 
                  ? 'bg-sao-purple shadow-[0_0_10px_#d8b4fe] text-sao-bg' 
                  : 'bg-sao-surface border border-sao-border text-sao-text/30 hover:border-sao-blue hover:text-sao-blue'
              }`}
            >
              {day + 1}
            </button>
          );
        })}
      </div>
    </div>
  );
}