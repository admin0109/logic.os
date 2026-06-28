import { CheckCircle2, Award, ArrowRight, HelpCircle } from 'lucide-react';
import { motion } from 'motion/react';
import { Puzzle, Category, Difficulty } from '../types';

interface PuzzleCardProps {
  key?: string;
  puzzle: Puzzle;
  isCompleted: boolean;
  onSelect: (puzzle: Puzzle) => void;
}

const CATEGORY_COLORS: Record<Category, string> = {
  Mantiq: 'bg-blue-500/10 text-blue-300 border-blue-500/20',
  Riyoziyot: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/20',
  Detektiv: 'bg-rose-500/10 text-rose-300 border-rose-500/20',
  Topishmoq: 'bg-amber-500/10 text-amber-300 border-amber-500/20',
  Kriptogramma: 'bg-purple-500/10 text-purple-300 border-purple-500/20',
};

const DIFFICULTY_COLORS: Record<Difficulty, string> = {
  Oson: 'text-emerald-400 bg-emerald-950/30 border-emerald-500/20',
  'Oʻrtacha': 'text-amber-400 bg-amber-950/30 border-amber-500/20',
  Qiyin: 'text-rose-400 bg-rose-950/30 border-rose-500/20',
};

export default function PuzzleCard({ puzzle, isCompleted, onSelect }: PuzzleCardProps) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.01 }}
      className={`glass-panel p-6 rounded-3xl flex flex-col justify-between h-64 gap-4 glass-panel-hover border border-white/10 transition-all ${
        isCompleted ? 'border-emerald-500/30 shadow-md shadow-emerald-500/5' : ''
      }`}
    >
      <div className="space-y-3">
        {/* Header Badges */}
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <span className={`text-[10px] font-semibold px-2.5 py-1 rounded-full border ${CATEGORY_COLORS[puzzle.category]}`}>
            {puzzle.category}
          </span>
          <div className="flex items-center gap-2">
            <span className={`text-[10px] font-mono px-2.5 py-0.5 rounded border ${DIFFICULTY_COLORS[puzzle.difficulty]}`}>
              {puzzle.difficulty}
            </span>
            {isCompleted && (
              <span className="flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-full font-medium border border-emerald-500/20 animate-pulse">
                <CheckCircle2 className="w-3 h-3" /> Yechildi
              </span>
            )}
          </div>
        </div>

        {/* Title */}
        <h3 className="text-base font-bold text-white tracking-tight line-clamp-1 group-hover:text-indigo-400 font-display">
          {puzzle.title}
        </h3>

        {/* Description Snippet */}
        <p className="text-xs text-slate-400 line-clamp-3 leading-relaxed font-sans">
          {puzzle.description}
        </p>
      </div>

      {/* Footer Controls */}
      <div className="flex items-center justify-between border-t border-white/5 pt-3 mt-auto">
        <div className="flex items-center gap-1 text-[11px] font-mono text-indigo-400 font-bold bg-indigo-500/5 px-2.5 py-1 rounded-lg border border-indigo-500/10">
          <Award className="w-3.5 h-3.5" />
          <span>+{puzzle.points} XP</span>
        </div>

        <button
          onClick={() => onSelect(puzzle)}
          className={`flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-xl transition-all cursor-pointer ${
            isCompleted
              ? 'bg-slate-800/60 hover:bg-slate-700 text-slate-300 border border-white/5'
              : 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/15 hover:shadow-indigo-500/30'
          }`}
        >
          <span>{isCompleted ? 'Qayta oʻqish' : 'Yechib koʻrish'}</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </motion.div>
  );
}
