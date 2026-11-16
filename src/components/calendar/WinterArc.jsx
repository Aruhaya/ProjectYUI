import { Flame, Code, BookOpen, GitCommit } from 'lucide-react';
import HolidayMatrix from './HolidayMatrix';

const KANA_DECK = [
  { char: 'あ', type: 'Hiragana (a)' }, { char: 'キ', type: 'Katakana (ki)' }, { char: 'む', type: 'Hiragana (mu)' },
  { char: 'シ', type: 'Katakana (shi)' }, { char: 'れ', type: 'Hiragana (re)' }, { char: 'ン', type: 'Katakana (n)' },
  { char: 'ツ', type: 'Katakana (tsu)' }, { char: 'ほ', type: 'Hiragana (ho)' }, { char: 'や', type: 'Hiragana (ya)' }
];
const JP_FACTS = [
  "Japanese has three writing systems: Hiragana, Katakana, and Kanji.",
  "The MEXT scholarship requires passing a rigorous Japanese language exam.",
  "Politeness levels in Japanese change the verb endings entirely (Keigo)."
];
const MOCK_COMMITS = [0, 1, 0, 0, 1, 1, 1, 0, 1, 0, 1, 1, 0, 0, 1, 0, 1, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1];

// Evaluated safely outside the render cycle to satisfy strict linters
const CURRENT_DAY_INDEX = new Date().getDay();
const DAILY_KANA = [
  KANA_DECK[CURRENT_DAY_INDEX % KANA_DECK.length],
  KANA_DECK[(CURRENT_DAY_INDEX + 1) % KANA_DECK.length],
  KANA_DECK[(CURRENT_DAY_INDEX + 2) % KANA_DECK.length]
];
const DAILY_FACT = JP_FACTS[CURRENT_DAY_INDEX % JP_FACTS.length];

export default function WinterArc({ store }) {
  const { winterStats, setWinterStats } = store;

  const handleUpdate = (field, value) => {
    setWinterStats(prev => ({ ...prev, [field]: Number(value) }));
    store.addToast("Matrix Updated");
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <h2 className="text-3xl font-bold text-sao-peach mb-8">WINTER ARC SCHEDULER</h2>
      <HolidayMatrix holidays={store.holidays} setHolidays={store.setHolidays} />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
        
        {/* Language Node */}
        <div className="sao-panel p-6 border-t-2 border-sao-blue flex flex-col justify-between">
          <div>
            <h3 className="flex items-center gap-2 font-bold text-sao-blue mb-4"><BookOpen size={18}/> N5 VOCAB NODE</h3>
            <div className="flex justify-between gap-2 mb-4">
              {DAILY_KANA.map((k, i) => (
                <div key={i} className="flex-1 bg-sao-bg p-3 rounded text-center border border-sao-border/50">
                  <h1 className="text-3xl text-white mb-1">{k.char}</h1>
                  <p className="font-mono text-[10px] text-sao-text/50 truncate" title={k.type}>{k.type}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-sao-bg/50 p-3 rounded border-l-2 border-sao-blue text-xs font-mono text-sao-text/80 leading-relaxed">
            <span className="text-sao-blue font-bold block mb-1">WEEKLY DATA:</span>
            {DAILY_FACT}
          </div>
        </div>

        {/* Strength Matrix */}
        <div className="sao-panel p-6 border-t-2 border-sao-peach flex flex-col justify-between">
          <h3 className="flex items-center gap-2 font-bold text-sao-peach mb-4"><Flame size={18}/> STRENGTH MATRIX</h3>
          <div className="space-y-6 font-mono text-sm">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sao-text/70">Pull-up Output (Reps)</span>
                <input type="number" className="w-16 bg-sao-bg border border-sao-border rounded px-2 py-1 text-center text-white focus:outline-none focus:border-sao-peach" value={winterStats.pullups} onChange={e => handleUpdate('pullups', e.target.value)} />
              </div>
              <div className="w-full bg-sao-bg h-2 rounded overflow-hidden"><div className="bg-sao-peach h-2 rounded transition-all" style={{width: `${Math.min((winterStats.pullups / 15) * 100, 100)}%`}}></div></div>
            </div>
            
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-sao-text/70">DB Output (KG)</span>
                <input type="number" className="w-16 bg-sao-bg border border-sao-border rounded px-2 py-1 text-center text-white focus:outline-none focus:border-sao-peach" value={winterStats.dbWeight} onChange={e => handleUpdate('dbWeight', e.target.value)} />
              </div>
              <div className="w-full bg-sao-bg h-2 rounded overflow-hidden"><div className="bg-sao-peach h-2 rounded transition-all" style={{width: `${Math.min((winterStats.dbWeight / 20) * 100, 100)}%`}}></div></div>
            </div>
          </div>
        </div>

        {/* Codebase Problem Set */}
        <div className="sao-panel p-6 border-t-2 border-sao-mint flex flex-col justify-between">
          <div>
            <h3 className="flex items-center gap-2 font-bold text-sao-mint mb-4"><Code size={18}/> CODEBASE PROBLEM SET</h3>
            <div className="space-y-4 font-mono text-sm">
              <div className="flex items-center justify-between bg-sao-bg/50 p-3 rounded border border-sao-border/50">
                <span className="text-sao-text/70">Problems Solved</span>
                <input type="number" className="w-20 bg-sao-bg border border-sao-border rounded px-2 py-1 text-center text-sao-mint focus:outline-none focus:border-sao-mint" value={winterStats.cpSolved} onChange={e => handleUpdate('cpSolved', e.target.value)} />
              </div>
              <div className="flex items-center justify-between bg-sao-bg/50 p-3 rounded border border-sao-border/50">
                <span className="text-sao-text/70">Max Rating Cleared</span>
                <input type="number" step="100" className="w-20 bg-sao-bg border border-sao-border rounded px-2 py-1 text-center text-sao-purple focus:outline-none focus:border-sao-purple" value={winterStats.cpRating} onChange={e => handleUpdate('cpRating', e.target.value)} />
              </div>
              <div className="flex items-center justify-between bg-sao-bg/50 p-3 rounded border border-sao-border/50">
                <span className="text-sao-text/70">Avg Tries / Problem</span>
                <input type="number" step="0.1" className="w-20 bg-sao-bg border border-sao-border rounded px-2 py-1 text-center text-sao-peach focus:outline-none focus:border-sao-peach" value={winterStats.cpTries} onChange={e => handleUpdate('cpTries', e.target.value)} />
              </div>
            </div>
          </div>

          <div className="mt-4 pt-4 border-t border-sao-border/50 font-mono text-xs">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sao-text/70 flex items-center gap-1.5"><GitCommit size={14} className="text-sao-mint"/> 30-DAY COMMIT STREAM</span>
              <span className="text-sao-mint font-bold">{MOCK_COMMITS.filter(Boolean).length} / 30 DAYS</span>
            </div>
            <div className="grid grid-cols-10 gap-1.5">
              {MOCK_COMMITS.map((active, idx) => (
                <div
                  key={idx}
                  title={`Day ${idx + 1}: ${active ? 'Active' : 'No Commits'}`}
                  className={`h-2.5 rounded-sm transition-all ${
                    active
                      ? 'bg-sao-mint shadow-[0_0_6px_#86efac]'
                      : 'bg-sao-bg border border-sao-border/50'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}