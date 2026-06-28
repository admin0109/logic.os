import { Award, Zap, Trophy, HelpCircle, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface NavbarProps {
  score: number;
  streak: number;
  activeTab: 'puzzles' | 'stats' | 'workshop';
  setActiveTab: (tab: 'puzzles' | 'stats' | 'workshop') => void;
  completedCount: number;
  totalCount: number;
}

export default function Navbar({
  score,
  streak,
  activeTab,
  setActiveTab,
  completedCount,
  totalCount,
}: NavbarProps) {
  // Calculate level based on score (e.g. 50 XP per level)
  const level = Math.floor(score / 50) + 1;
  const currentLevelXp = score % 50;
  const xpPercentage = Math.min((currentLevelXp / 50) * 100, 100);

  return (
    <header className="sticky top-0 z-50 w-full glass-panel border-b border-white/10 px-4 py-3 md:px-8">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Brand / Logo */}
        <div className="flex items-center gap-3">
          <motion.div
            initial={{ rotate: -10, scale: 0.9 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ duration: 0.5, type: 'spring' }}
            className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20 text-white"
          >
            <span className="font-bold text-xl font-display">L</span>
          </motion.div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-white font-display">
              LOGIC<span className="text-indigo-400 font-medium">.OS</span>
            </h1>
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-semibold font-mono">
              Advanced Puzzle System
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center bg-slate-950/60 p-1 rounded-xl border border-white/5 shadow-inner">
          <button
            onClick={() => setActiveTab('puzzles')}
            className={`px-4 py-2 text-sm rounded-lg font-medium transition-all duration-200 cursor-pointer ${
              activeTab === 'puzzles'
                ? 'bg-gradient-to-r from-indigo-500/20 to-purple-500/20 text-indigo-400 border border-indigo-500/30 shadow-md shadow-indigo-500/5'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Boshqotirmalar
          </button>
          <button
            onClick={() => setActiveTab('stats')}
            className={`px-4 py-2 text-sm rounded-lg font-medium transition-all duration-200 cursor-pointer ${
              activeTab === 'stats'
                ? 'bg-gradient-to-r from-indigo-500/20 to-purple-500/20 text-indigo-400 border border-indigo-500/30 shadow-md shadow-indigo-500/5'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Statistika
          </button>
          <button
            onClick={() => setActiveTab('workshop')}
            className={`px-4 py-2 text-sm rounded-lg font-medium transition-all duration-200 cursor-pointer ${
              activeTab === 'workshop'
                ? 'bg-gradient-to-r from-indigo-500/20 to-purple-500/20 text-indigo-400 border border-indigo-500/30 shadow-md shadow-indigo-500/5'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            Ustaxona
          </button>
        </nav>

        {/* Stats Summary Panel */}
        <div className="flex items-center gap-4 flex-wrap justify-center">
          {/* Level & XP Gauge */}
          <div className="flex items-center gap-2 bg-slate-950/40 px-3 py-1.5 rounded-xl border border-white/5">
            <div className="flex flex-col text-right">
              <span className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">Daraja</span>
              <span className="text-xs font-bold font-display text-white">Lvl {level}</span>
            </div>
            <div className="w-16 h-2 bg-slate-800 rounded-full overflow-hidden relative">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 transition-all duration-500"
                style={{ width: `${xpPercentage}%` }}
              />
            </div>
            <span className="text-[9px] text-indigo-400 font-mono font-medium">{currentLevelXp}/50 XP</span>
          </div>

          {/* XP Score Badge */}
          <div className="flex items-center gap-1.5 bg-slate-950/40 px-3 py-1.5 rounded-xl border border-white/5">
            <Trophy className="w-4 h-4 text-amber-400" />
            <div className="flex flex-col">
              <span className="text-[9px] text-slate-400 uppercase leading-none font-mono">Ball</span>
              <span className="text-xs font-bold text-white leading-tight font-mono">{score} XP</span>
            </div>
          </div>

          {/* Streak Badge */}
          <div className="flex items-center gap-1.5 bg-slate-950/40 px-3 py-1.5 rounded-xl border border-white/5">
            <Zap className={`w-4 h-4 ${streak > 0 ? 'text-orange-500 animate-pulse' : 'text-slate-500'}`} />
            <div className="flex flex-col">
              <span className="text-[9px] text-slate-400 uppercase leading-none font-mono">Kunlik</span>
              <span className="text-xs font-bold text-white leading-tight font-mono">{streak} kun</span>
            </div>
          </div>

          {/* Completion Ratio */}
          <div className="flex items-center gap-1.5 bg-indigo-500/10 border border-indigo-500/20 px-3 py-1.5 rounded-xl text-indigo-300">
            <Award className="w-4 h-4" />
            <span className="text-xs font-semibold font-mono">
              {completedCount}/{totalCount}
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
