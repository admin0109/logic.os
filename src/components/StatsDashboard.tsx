import React from 'react';
import { Trophy, CheckCircle, Flame, Star, Award, Sparkles, Brain } from 'lucide-react';
import { motion } from 'motion/react';
import { UserProgress, Category } from '../types';

interface StatsDashboardProps {
  progress: UserProgress;
  totalPuzzles: number;
}

const CATEGORY_COLORS: Record<Category, string> = {
  Mantiq: 'from-blue-500 to-indigo-500 shadow-blue-500/10',
  Riyoziyot: 'from-emerald-500 to-teal-500 shadow-emerald-500/10',
  Detektiv: 'from-rose-500 to-pink-500 shadow-rose-500/10',
  Topishmoq: 'from-amber-500 to-orange-500 shadow-amber-500/10',
  Kriptogramma: 'from-purple-500 to-fuchsia-500 shadow-purple-500/10',
};

const CATEGORY_LABELS: Record<Category, string> = {
  Mantiq: 'Mantiqiy Deduksiya',
  Riyoziyot: 'Matematika & Riyoziyot',
  Detektiv: 'Kriminalistik Detektiv',
  Topishmoq: 'Klassik Topishmoqlar',
  Kriptogramma: 'Shifrlash & Kodlar',
};

export default function StatsDashboard({ progress, totalPuzzles }: StatsDashboardProps) {
  const level = Math.floor(progress.score / 50) + 1;
  const currentLevelXp = progress.score % 50;
  const xpPercentage = Math.min((currentLevelXp / 50) * 100, 100);

  // Completed percentage
  const totalCompleted = progress.completedIds.length;
  const completionRate = totalPuzzles > 0 ? Math.round((totalCompleted / totalPuzzles) * 100) : 0;

  // Find most played category
  const sortedCategories = (Object.keys(progress.categoryStats) as Category[]).sort(
    (a, b) => progress.categoryStats[b] - progress.categoryStats[a]
  );
  const favoriteCategory = sortedCategories[0] || 'Mantiq';

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Overview stats - Bento grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1: Level */}
        <motion.div
          whileHover={{ y: -4 }}
          className="glass-panel p-6 rounded-3xl flex items-center gap-4 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/5 rounded-full blur-2xl -mr-8 -mt-8" />
          <div className="p-3 bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 rounded-xl">
            <Award className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">Tajriba & Daraja</p>
            <h4 className="text-2xl font-bold font-display text-white mt-1">Lvl {level}</h4>
            <div className="mt-2 w-full bg-slate-950/50 h-1.5 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500" style={{ width: `${xpPercentage}%` }} />
            </div>
            <p className="text-[10px] text-slate-500 font-mono mt-1">{currentLevelXp}/50 XP keyingi darajagacha</p>
          </div>
        </motion.div>

        {/* Card 2: Score */}
        <motion.div
          whileHover={{ y: -4 }}
          className="glass-panel p-6 rounded-3xl flex items-center gap-4 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 rounded-full blur-2xl -mr-8 -mt-8" />
          <div className="p-3 bg-amber-500/10 border border-amber-500/20 text-amber-400 rounded-xl">
            <Trophy className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">Jami Toʻplangan Ball</p>
            <h4 className="text-2xl font-bold font-display text-white mt-1">{progress.score} XP</h4>
            <p className="text-[10px] text-slate-500 font-sans mt-2">Miyangiz faolligi va erishilgan marralar</p>
          </div>
        </motion.div>

        {/* Card 3: Completed */}
        <motion.div
          whileHover={{ y: -4 }}
          className="glass-panel p-6 rounded-3xl flex items-center gap-4 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl -mr-8 -mt-8" />
          <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl">
            <CheckCircle className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">Yechilgan Masalalar</p>
            <h4 className="text-2xl font-bold font-display text-white mt-1">
              {totalCompleted} <span className="text-xs text-slate-400 font-sans">/ {totalPuzzles}</span>
            </h4>
            <div className="mt-2 w-full bg-slate-950/50 h-1.5 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500" style={{ width: `${completionRate}%` }} />
            </div>
            <p className="text-[10px] text-slate-500 font-mono mt-1">{completionRate}% yutuq darajasi</p>
          </div>
        </motion.div>

        {/* Card 4: Streak */}
        <motion.div
          whileHover={{ y: -4 }}
          className="glass-panel p-6 rounded-3xl flex items-center gap-4 relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/5 rounded-full blur-2xl -mr-8 -mt-8" />
          <div className="p-3 bg-orange-500/10 border border-orange-500/20 text-orange-400 rounded-xl">
            <Flame className="w-6 h-6" />
          </div>
          <div className="flex-1">
            <p className="text-xs font-mono text-slate-400 uppercase tracking-wider">Kunlik Ketma-ketlik</p>
            <h4 className="text-2xl font-bold font-display text-white mt-1">{progress.streak} kun</h4>
            <p className="text-[10px] text-slate-500 font-sans mt-2">Har kuni bittadan topishmoq yeching!</p>
          </div>
        </motion.div>
      </div>

      {/* Charts section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Interactive SVG Bar chart of categories */}
        <div className="glass-panel p-6 rounded-3xl lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2">
            <Brain className="w-5 h-5 text-indigo-400" />
            <h3 className="text-lg font-bold font-display text-white">Yechilgan Mavzular Profili</h3>
          </div>
          <p className="text-xs text-slate-400 mb-6 leading-relaxed">
            Sizning kuchli va zaif mantiqiy tomonlaringiz. Har bir yoʻnalish boʻyicha muvaffaqiyatli yechilgan savollar soni koʻrsatilgan.
          </p>

          <div className="space-y-4">
            {(Object.keys(progress.categoryStats) as Category[]).map((cat) => {
              const solved = progress.categoryStats[cat] || 0;
              // Normalize based on solved counts, let's say max scale is 5 for visual display
              const percentage = Math.min((solved / 5) * 100, 100);

              return (
                <div key={cat} className="space-y-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-slate-300">{CATEGORY_LABELS[cat]}</span>
                    <span className="font-mono font-bold text-indigo-400">{solved} ta yechildi</span>
                  </div>
                  <div className="h-3 bg-slate-950/60 rounded-full border border-white/5 overflow-hidden">
                    <div
                      className={`h-full bg-gradient-to-r ${CATEGORY_COLORS[cat]} rounded-full transition-all duration-700`}
                      style={{ width: `${Math.max(percentage, 3)}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Achievements / Dynamic Trophy card */}
        <div className="glass-panel p-6 rounded-3xl space-y-4 flex flex-col justify-between">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
              <h3 className="text-lg font-bold font-display text-white">Sizning Unvoningiz</h3>
            </div>
            <p className="text-xs text-slate-400">
              Oʻyin davomida toʻplagan ballaringiz asosida belgilanadigan maxsus mantiqiy darajangiz:
            </p>
          </div>

          {/* Achievement visual badge */}
          <div className="py-6 flex flex-col items-center justify-center text-center">
            <motion.div
              animate={{
                scale: [1, 1.04, 1],
                rotate: [0, 2, -2, 0],
              }}
              transition={{
                duration: 6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="w-24 h-24 rounded-full bg-gradient-to-tr from-indigo-500/20 to-purple-500/20 border-2 border-indigo-500/30 flex items-center justify-center shadow-lg shadow-indigo-500/10 mb-3"
            >
              <Star className="w-12 h-12 text-indigo-400 fill-indigo-400/20" />
            </motion.div>
            <h4 className="text-lg font-bold font-display text-white">
              {progress.score >= 100
                ? 'Buyuk Deduktiv Guru'
                : progress.score >= 50
                ? 'Mantiqiy Izquvar'
                : progress.score >= 20
                ? 'Zukko Shogird'
                : 'Boshlovchi Faylasuf'}
            </h4>
            <p className="text-[11px] text-indigo-300 font-mono mt-1 uppercase tracking-wider">
              {progress.score} Ball Unvoni
            </p>
          </div>

          {/* Extra motivation sentence */}
          <div className="bg-slate-950/40 p-3 rounded-xl border border-white/5 text-center text-xs text-slate-400">
            {progress.score >= 100
              ? 'Ajoyib! Siz mantiqiy mushohada yuritishda tengsizsiz.'
              : 'Yangi topishmoqlarni yechishda davom eting va buyuk darajalarni zabt eting.'}
          </div>
        </div>
      </div>
    </div>
  );
}
