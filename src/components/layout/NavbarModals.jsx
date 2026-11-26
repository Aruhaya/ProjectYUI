import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  User, 
  X, 
  Send, 
  Lightbulb, 
  CheckCircle, 
  Code2, 
  Mail, 
  Terminal, 
  Heart, 
  Plus
} from 'lucide-react';

// =========================================================================
// 1. USER LOGIN / CADET IDENTITY MODAL
// =========================================================================
export function UserProfileModal({ isOpen, onClose, store, onProfileUpdate }) {
  const [profile, setProfile] = useState(() => {
    try {
      const saved = localStorage.getItem('yui_user_profile');
      if (saved) return JSON.parse(saved);
    } catch {
      // Fallback
    }
    return {
      name: 'Cadet Aruhaya',
      regNo: '24EXCS1042',
      division: 'EXCS-A',
      batch: 'B2',
      branch: 'Computer Science & Engineering (EXCS)',
      semester: 'Semester I',
      isAuthenticated: true
    };
  });

  const handleSave = (e) => {
    e?.preventDefault?.();
    try {
      localStorage.setItem('yui_user_profile', JSON.stringify(profile));
    } catch {
      // Storage unavailable
    }
    onProfileUpdate?.(profile.name);
    store.addToast(`CADET PROFILE UPDATED: ${profile.name.toUpperCase()}`);
    onClose();
  };

  const handleToggleAuth = () => {
    const nextAuth = !profile.isAuthenticated;
    const updated = { ...profile, isAuthenticated: nextAuth };
    setProfile(updated);
    try {
      localStorage.setItem('yui_user_profile', JSON.stringify(updated));
    } catch {
      // Storage unavailable
    }
    store.addToast(nextAuth ? 'IDENTITY SYNCED: AUTHENTICATED' : 'SWITCHED TO GUEST CADET MODE');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="sao-panel w-full max-w-lg p-5 sm:p-6 space-y-4 border-2 relative"
      >
        {/* Header */}
        <div className="flex justify-between items-start border-b border-sao-border pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-sao-blue/20 text-sao-blue border border-sao-blue/40 flex items-center justify-center">
              <User size={22} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-sao-mint font-bold px-1.5 py-0.2 rounded bg-sao-mint/15">
                  {profile.isAuthenticated ? 'VERIFIED CADET' : 'GUEST MODE'}
                </span>
                <span className="text-[10px] font-mono text-sao-text/40">VIT EXCS PROTOCOL</span>
              </div>
              <h3 className="text-lg font-bold font-orbitron text-white">CADET IDENTITY & PROFILE</h3>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-lg text-sao-text/60 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Profile Form */}
        <form onSubmit={handleSave} className="space-y-3 font-mono text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-[10px] text-sao-text/60 block mb-1 uppercase font-bold">Cadet Call-Sign / Name</label>
              <input
                type="text"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                className="w-full bg-sao-bg border border-sao-border rounded-lg px-3 py-1.5 text-white font-bold outline-none focus:border-sao-blue"
                required
              />
            </div>
            <div>
              <label className="text-[10px] text-sao-text/60 block mb-1 uppercase font-bold">Registration / Roll No</label>
              <input
                type="text"
                value={profile.regNo}
                onChange={(e) => setProfile({ ...profile, regNo: e.target.value })}
                className="w-full bg-sao-bg border border-sao-border rounded-lg px-3 py-1.5 text-white font-bold outline-none focus:border-sao-blue"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            <div>
              <label className="text-[10px] text-sao-text/60 block mb-1 uppercase font-bold">Division</label>
              <input
                type="text"
                value={profile.division}
                onChange={(e) => setProfile({ ...profile, division: e.target.value })}
                className="w-full bg-sao-bg border border-sao-border rounded-lg px-3 py-1.5 text-white font-bold outline-none focus:border-sao-blue"
              />
            </div>
            <div>
              <label className="text-[10px] text-sao-text/60 block mb-1 uppercase font-bold">Lab Batch</label>
              <input
                type="text"
                value={profile.batch}
                onChange={(e) => setProfile({ ...profile, batch: e.target.value })}
                className="w-full bg-sao-bg border border-sao-border rounded-lg px-3 py-1.5 text-white font-bold outline-none focus:border-sao-blue"
              />
            </div>
            <div className="col-span-2 sm:col-span-1">
              <label className="text-[10px] text-sao-text/60 block mb-1 uppercase font-bold">Semester</label>
              <input
                type="text"
                value={profile.semester}
                disabled
                className="w-full bg-sao-bg/50 border border-sao-border/50 text-sao-text/50 rounded-lg px-3 py-1.5"
              />
            </div>
          </div>

          {/* Academic Standing Snapshot Card */}
          <div className="p-3 bg-sao-bg/80 rounded-xl border border-sao-border space-y-1.5 mt-2">
            <div className="flex justify-between items-center text-[10px] text-sao-text/50 uppercase border-b border-sao-border pb-1">
              <span>LIVE ACADEMIC TELEMETRY</span>
              <span className="text-sao-mint font-bold">ONLINE</span>
            </div>
            <div className="flex justify-between items-center text-xs pt-1">
              <span className="text-sao-text/80">Affiliated Program:</span>
              <span className="text-white font-bold truncate max-w-[200px]">{profile.branch}</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-sao-text/80">Auth State:</span>
              <button
                type="button"
                onClick={handleToggleAuth}
                className={`text-[10px] px-2 py-0.5 rounded font-bold border transition-colors ${
                  profile.isAuthenticated 
                    ? 'bg-sao-mint/20 text-sao-mint border-sao-mint/40 hover:bg-sao-mint/30'
                    : 'bg-sao-peach/20 text-sao-peach border-sao-peach/40 hover:bg-sao-peach/30'
                }`}
              >
                {profile.isAuthenticated ? 'AUTHENTICATED (CLICK TO LOGOUT)' : 'GUEST (CLICK TO LOG IN)'}
              </button>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex gap-2 pt-2">
            <button
              type="submit"
              className="flex-1 py-2 bg-sao-blue text-sao-bg font-bold rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5"
            >
              <CheckCircle size={14} /> SAVE CREDENTIALS
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-sao-surface border border-sao-border text-sao-text/70 rounded-lg hover:text-white"
            >
              CLOSE
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
}

// =========================================================================
// 2. CONTACT DEV / TRANSMISSION TERMINAL MODAL
// =========================================================================
export function ContactDevModal({ isOpen, onClose, store }) {
  const [channel, setChannel] = useState('bug');
  const [dispatchText, setDispatchText] = useState('');
  const [dispatches, setDispatches] = useState(() => {
    try {
      const saved = localStorage.getItem('yui_dev_dispatches');
      if (saved) return JSON.parse(saved);
    } catch {
      // Fallback
    }
    return [
      { id: 'disp_1', channel: 'Intel', text: 'Floor 74 EXCS telemetry system initiated.', timestamp: 'Initial Boot' }
    ];
  });

  const handleSend = (e) => {
    e.preventDefault();
    if (!dispatchText.trim()) return;

    const newDisp = {
      id: `disp_${Date.now()}`,
      channel: channel.toUpperCase(),
      text: dispatchText.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    const next = [newDisp, ...dispatches];
    setDispatches(next);
    try {
      localStorage.setItem('yui_dev_dispatches', JSON.stringify(next));
    } catch {
      // Storage unavailable
    }
    store.addToast(`TRANSMISSION DISPATCHED TO DEV HQ [#${newDisp.id.slice(-4)}]`);
    setDispatchText('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="sao-panel w-full max-w-lg p-5 sm:p-6 space-y-4 border-2 border-sao-blue relative"
      >
        {/* Header */}
        <div className="flex justify-between items-start border-b border-sao-border pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-sao-purple/20 text-sao-purple border border-sao-purple/40 flex items-center justify-center">
              <Terminal size={22} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-sao-purple font-bold px-1.5 py-0.2 rounded bg-sao-purple/15">
                  COMMAND UPLINK
                </span>
                <span className="text-[10px] font-mono text-sao-text/40">DEV PROTOCOL</span>
              </div>
              <h3 className="text-lg font-bold font-orbitron text-white">CONTACT LEAD DEVELOPER</h3>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-lg text-sao-text/60 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Developer Info Card */}
        <div className="p-3 bg-sao-bg/90 rounded-xl border border-sao-border text-xs font-mono space-y-2">
          <div className="flex justify-between items-center text-[10px] text-sao-text/50 uppercase border-b border-sao-border pb-1">
            <span>DEVELOPER DOSSIER</span>
            <span className="text-sao-mint font-bold">ONLINE // LISTENING</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] pt-1">
            <div>
              <span className="text-sao-text/60 block text-[10px]">Lead Architect:</span>
              <strong className="text-white">Arghya Rajput (Aruhaya)</strong>
            </div>
            <div>
              <span className="text-sao-text/60 block text-[10px]">Division / Cohort:</span>
              <span className="text-sao-blue">VIT EXCS 2026 Batch</span>
            </div>
            <div className="flex items-center gap-1.5 text-[11px]">
              <Code2 size={13} className="text-sao-text/60" />
              <a 
                href="https://github.com/Aruhaya/ProjectYUI" 
                target="_blank" 
                rel="noreferrer"
                className="text-sao-blue hover:underline"
              >
                github.com/Aruhaya/ProjectYUI
              </a>
            </div>
            <div className="flex items-center gap-1.5 text-[11px]">
              <Mail size={13} className="text-sao-text/60" />
              <span className="text-sao-text/80">dev@project-yui.ac</span>
            </div>
          </div>
        </div>

        {/* Transmission Input Form */}
        <form onSubmit={handleSend} className="space-y-3 font-mono text-xs">
          <div>
            <label className="text-[10px] text-sao-text/60 block mb-1 uppercase font-bold">Transmission Channel</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'bug', label: 'Bug Report' },
                { id: 'feature', label: 'Feature Intel' },
                { id: 'collab', label: 'Academic Collab' }
              ].map(c => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setChannel(c.id)}
                  className={`py-1 text-center rounded border transition-colors ${
                    channel === c.id
                      ? 'bg-sao-blue text-sao-bg font-bold border-sao-blue'
                      : 'bg-sao-surface border-sao-border text-sao-text/70 hover:text-white'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-[10px] text-sao-text/60 block mb-1 uppercase font-bold">Transmission Memo / Feedback</label>
            <textarea
              rows="3"
              value={dispatchText}
              onChange={(e) => setDispatchText(e.target.value)}
              placeholder="Report an academic bug, edge case, or message directly to dev..."
              className="w-full bg-sao-bg border border-sao-border rounded-lg p-2.5 text-white outline-none focus:border-sao-blue resize-none"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full py-2 bg-sao-purple text-sao-bg font-bold rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
          >
            <Send size={14} /> TRANSMIT DISPATCH TO COMMAND
          </button>
        </form>

        {/* Recent Dispatches Log */}
        {dispatches.length > 0 && (
          <div className="space-y-1.5 pt-2 border-t border-sao-border">
            <div className="flex justify-between items-center text-[10px] text-sao-text/40 uppercase">
              <span>LOCAL DISPATCH LOGS</span>
              <span>{dispatches.length} Total</span>
            </div>
            <div className="max-h-24 overflow-y-auto space-y-1 custom-scrollbar pr-1">
              {dispatches.map(d => (
                <div key={d.id} className="p-1.5 bg-sao-bg/50 border border-sao-border/40 rounded text-[10px] flex justify-between items-center">
                  <div className="truncate pr-2">
                    <span className="text-sao-blue font-bold mr-1.5">[{d.channel}]</span>
                    <span className="text-white/80">{d.text}</span>
                  </div>
                  <span className="text-sao-text/40 shrink-0">{d.timestamp}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </motion.div>
    </div>
  );
}

// =========================================================================
// 3. SUGGESTIONS BOX & WISHLIST MODAL
// =========================================================================
export function SuggestionBoxModal({ isOpen, onClose, store }) {
  const [category, setCategory] = useState('Feature');
  const [title, setTitle] = useState('');
  const [details, setDetails] = useState('');
  const [suggestions, setSuggestions] = useState(() => {
    try {
      const saved = localStorage.getItem('yui_suggestions');
      if (saved) return JSON.parse(saved);
    } catch {
      // Fallback
    }
    return [
      { id: 'sug_1', category: 'Feature', title: 'Support for Semester II syllabus transition', upvotes: 14, status: 'IN DECK' },
      { id: 'sug_2', category: 'UI Theme', title: 'Goth / Neon Tokyo Night theme aesthetic', upvotes: 9, status: 'UNDER REVIEW' },
      { id: 'sug_3', category: 'Subject', title: 'Add HackerRank problem scraper for SP Lab', upvotes: 21, status: 'ACCEPTED' }
    ];
  });

  const handleUpvote = (id) => {
    const updated = suggestions.map(s => s.id === id ? { ...s, upvotes: s.upvotes + 1 } : s);
    setSuggestions(updated);
    try {
      localStorage.setItem('yui_suggestions', JSON.stringify(updated));
    } catch {
      // Storage unavailable
    }
    store.addToast("Suggestion upvoted +1");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newSug = {
      id: `sug_${Date.now()}`,
      category,
      title: title.trim(),
      details: details.trim(),
      upvotes: 1,
      status: 'NEW TRANSMISSION'
    };

    const next = [newSug, ...suggestions];
    setSuggestions(next);
    try {
      localStorage.setItem('yui_suggestions', JSON.stringify(next));
    } catch {
      // Storage unavailable
    }
    store.addToast("Suggestion added to Academic Deck!");
    setTitle('');
    setDetails('');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/75 backdrop-blur-sm animate-fade-in">
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 10 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 10 }}
        className="sao-panel w-full max-w-xl p-5 sm:p-6 space-y-4 border-2 border-sao-mint relative max-h-[90vh] overflow-y-auto custom-scrollbar"
      >
        {/* Header */}
        <div className="flex justify-between items-start border-b border-sao-border pb-3">
          <div className="flex items-center gap-2.5">
            <div className="w-10 h-10 rounded-xl bg-sao-mint/20 text-sao-mint border border-sao-mint/40 flex items-center justify-center">
              <Lightbulb size={22} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-mono text-sao-mint font-bold px-1.5 py-0.2 rounded bg-sao-mint/15">
                  COMMUNITY WISHLIST
                </span>
                <span className="text-[10px] font-mono text-sao-text/40">HUD ITERATION MATRIX</span>
              </div>
              <h3 className="text-lg font-bold font-orbitron text-white">SUGGESTION & FEATURE BOX</h3>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1 rounded-lg text-sao-text/60 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X size={18} />
          </button>
        </div>

        {/* Suggestion Submission Form */}
        <form onSubmit={handleSubmit} className="p-3 bg-sao-bg/90 rounded-xl border border-sao-border space-y-3 font-mono text-xs">
          <div className="flex justify-between items-center text-[10px] text-sao-mint font-bold border-b border-sao-border pb-1">
            <span>SUBMIT NEW ACADEMIC SUGGESTION</span>
            <span className="text-sao-text/50">LIVE TELEMETRY</span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {['Feature', 'UI Theme', 'Subject', 'Academic Tool', 'Bug Fix'].map(cat => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-2 py-0.5 rounded text-[10px] font-bold border transition-colors ${
                  category === cat
                    ? 'bg-sao-mint text-sao-bg border-sao-mint'
                    : 'bg-sao-surface border-sao-border text-sao-text/60 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Brief suggestion title (e.g., Add GPA calculator for practical labs)..."
              className="w-full bg-sao-surface border border-sao-border rounded-lg px-3 py-1.5 text-white font-bold outline-none focus:border-sao-mint"
              required
            />
          </div>

          <div>
            <textarea
              rows="2"
              value={details}
              onChange={(e) => setDetails(e.target.value)}
              placeholder="Describe how this feature will assist student survival..."
              className="w-full bg-sao-surface border border-sao-border rounded-lg p-2 text-white outline-none focus:border-sao-mint resize-none text-[11px]"
            />
          </div>

          <button
            type="submit"
            className="w-full py-1.5 bg-sao-mint text-sao-bg font-bold rounded-lg hover:opacity-90 transition-opacity flex items-center justify-center gap-1.5"
          >
            <Plus size={14} /> LOG SUGGESTION TO DECK
          </button>
        </form>

        {/* Existing Suggestions List */}
        <div className="space-y-2 pt-1 font-mono">
          <div className="flex justify-between items-center text-[11px] text-sao-text/60">
            <span className="font-bold uppercase">COMMUNITY FEATURE PIPELINE ({suggestions.length})</span>
            <span className="text-[10px]">TAP ♡ TO UPVOTE</span>
          </div>

          <div className="space-y-2 max-h-56 overflow-y-auto custom-scrollbar pr-1">
            {suggestions.map((s) => (
              <div 
                key={s.id} 
                className="p-3 bg-sao-surface rounded-xl border border-sao-border flex justify-between items-start gap-3 hover:border-sao-mint/60 transition-colors"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1.5 mb-1">
                    <span className="text-[9px] px-1.5 py-0.2 rounded font-bold bg-sao-mint/15 text-sao-mint">
                      {s.category}
                    </span>
                    <span className="text-[9px] px-1.5 py-0.2 rounded font-bold bg-white/10 text-white/60">
                      {s.status}
                    </span>
                  </div>
                  <h4 className="text-xs font-bold text-white leading-snug">{s.title}</h4>
                  {s.details && (
                    <p className="text-[10px] text-sao-text/60 mt-1 leading-relaxed">{s.details}</p>
                  )}
                </div>

                <button
                  onClick={() => handleUpvote(s.id)}
                  className="flex items-center gap-1 px-2 py-1 rounded-lg bg-sao-bg border border-sao-border hover:border-sao-mint text-sao-mint text-[11px] font-bold shrink-0 transition-transform active:scale-95"
                  title="Upvote Suggestion"
                >
                  <Heart size={12} className="fill-sao-mint/40" />
                  <span>{s.upvotes}</span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
}
