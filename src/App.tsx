import { useState, useEffect } from 'react';
import { Sparkles, Brain, Search, Filter, RotateCcw, Flame, Check, HelpCircle, AlertTriangle, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Puzzle, UserProgress, Category, Difficulty } from './types';
import { INITIAL_PUZZLES } from './puzzles';
import Navbar from './components/Navbar';
import PuzzleCard from './components/PuzzleCard';
import PuzzleViewer from './components/PuzzleViewer';
import StatsDashboard from './components/StatsDashboard';
import Workshop from './components/Workshop';

const EMPTY_STATS: Record<Category, number> = {
  Mantiq: 0,
  Riyoziyot: 0,
  Detektiv: 0,
  Topishmoq: 0,
  Kriptogramma: 0,
};

const DEFAULT_PROGRESS: UserProgress = {
  score: 0,
  completedIds: [],
  hintsUsedIds: [],
  streak: 0,
  lastActiveDate: null,
  categoryStats: EMPTY_STATS,
};

export default function App() {
  // Tabs and general navigation
  const [activeTab, setActiveTab] = useState<'puzzles' | 'stats' | 'workshop'>('puzzles');
  const [selectedPuzzle, setSelectedPuzzle] = useState<Puzzle | null>(null);

  // Core database and user progress states
  const [puzzles, setPuzzles] = useState<Puzzle[]>(INITIAL_PUZZLES);
  const [progress, setProgress] = useState<UserProgress>(DEFAULT_PROGRESS);

  // Filters state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'all'>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<Difficulty | 'all'>('all');
  const [showUncompletedOnly, setShowUncompletedOnly] = useState(false);

  // Daily Challenge state
  const [dailyPuzzle, setDailyPuzzle] = useState<Puzzle | null>(null);

  // Load state from LocalStorage on mount
  useEffect(() => {
    // Load custom puzzles
    const storedCustom = localStorage.getItem('custom_puzzles');
    const customList: Puzzle[] = storedCustom ? JSON.parse(storedCustom) : [];
    setPuzzles([...INITIAL_PUZZLES, ...customList]);

    // Load progress
    const storedProgress = localStorage.getItem('puzzle_progress');
    if (storedProgress) {
      try {
        const parsed: UserProgress = JSON.parse(storedProgress);
        // Ensure stats fields exist
        const updatedStats = { ...EMPTY_STATS, ...(parsed.categoryStats || {}) };
        setProgress({
          score: parsed.score ?? 0,
          completedIds: parsed.completedIds ?? [],
          hintsUsedIds: parsed.hintsUsedIds ?? [],
          streak: parsed.streak ?? 0,
          lastActiveDate: parsed.lastActiveDate ?? null,
          categoryStats: updatedStats,
        });
      } catch (e) {
        setProgress(DEFAULT_PROGRESS);
      }
    } else {
      setProgress(DEFAULT_PROGRESS);
    }
  }, []);

  // Set up Daily Challenge
  useEffect(() => {
    if (puzzles.length > 0) {
      // Pick a daily challenge based on day-of-year so everyone gets the same daily puzzle
      const today = new Date();
      const dayHash = today.getDate() + today.getMonth() * 31;
      const index = dayHash % puzzles.length;
      setDailyPuzzle(puzzles[index]);
    }
  }, [puzzles]);

  // Handle streak updates when a puzzle is solved
  const updateStreak = (currentProgress: UserProgress) => {
    const todayStr = new Date().toDateString();
    const lastActive = currentProgress.lastActiveDate;

    let newStreak = currentProgress.streak;

    if (lastActive === null) {
      // First puzzle ever solved
      newStreak = 1;
    } else {
      const lastDate = new Date(lastActive);
      const todayDate = new Date(todayStr);
      
      // Calculate difference in days
      const diffTime = Math.abs(todayDate.getTime() - lastDate.getTime());
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

      if (diffDays === 1) {
        // Solved yesterday, streak goes up!
        newStreak += 1;
      } else if (diffDays > 1) {
        // Missed days, reset streak to 1
        newStreak = 1;
      }
      // If diffDays === 0, they already solved one today, streak is preserved.
    }

    return {
      streak: newStreak,
      lastActiveDate: todayStr,
    };
  };

  // Solve Action Handler
  const handleSolvePuzzle = (puzzleId: string, points: number) => {
    // Avoid double counting
    if (progress.completedIds.includes(puzzleId)) return;

    setProgress((prev) => {
      const nextCompleted = [...prev.completedIds, puzzleId];
      
      // Calculate new score
      let scoreIncrement = points;
      // Bonus: If it's a daily challenge, add +10 extra points!
      if (dailyPuzzle && dailyPuzzle.id === puzzleId) {
        scoreIncrement += 10;
      }
      const nextScore = prev.score + scoreIncrement;

      // Update category statistics
      const puzzle = puzzles.find((p) => p.id === puzzleId);
      const nextStats = { ...prev.categoryStats };
      if (puzzle) {
        nextStats[puzzle.category] = (nextStats[puzzle.category] || 0) + 1;
      }

      // Calculate streak
      const streakObj = updateStreak({
        ...prev,
        score: nextScore,
        completedIds: nextCompleted,
        categoryStats: nextStats,
      });

      const updatedProgress: UserProgress = {
        score: nextScore,
        completedIds: nextCompleted,
        hintsUsedIds: prev.hintsUsedIds,
        streak: streakObj.streak,
        lastActiveDate: streakObj.lastActiveDate,
        categoryStats: nextStats,
      };

      // Persist in LocalStorage
      localStorage.setItem('puzzle_progress', JSON.stringify(updatedProgress));
      return updatedProgress;
    });
  };

  // Create/Add Custom Puzzle Handler
  const handleAddCustomPuzzle = (newPuzzle: Puzzle) => {
    // Add to local state
    const nextPuzzles = [...puzzles, newPuzzle];
    setPuzzles(nextPuzzles);

    // Persist list of custom puzzles separately
    const storedCustom = localStorage.getItem('custom_puzzles');
    const customList: Puzzle[] = storedCustom ? JSON.parse(storedCustom) : [];
    localStorage.setItem('custom_puzzles', JSON.stringify([...customList, newPuzzle]));
  };

  // Reset all stats/scores
  const handleResetProgress = () => {
    if (confirm('Barcha ballar, yutuqlar va statistikangizni butunlay oʻchirmoqchimisiz?')) {
      localStorage.removeItem('puzzle_progress');
      localStorage.removeItem('custom_puzzles');
      setProgress(DEFAULT_PROGRESS);
      setPuzzles(INITIAL_PUZZLES);
      setSelectedPuzzle(null);
      setActiveTab('puzzles');
    }
  };

  // Filtering Logic
  const filteredPuzzles = puzzles.filter((puzzle) => {
    const matchesSearch =
      puzzle.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      puzzle.description.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'all' || puzzle.category === selectedCategory;
    const matchesDifficulty = selectedDifficulty === 'all' || puzzle.difficulty === selectedDifficulty;
    const matchesCompleted = !showUncompletedOnly || !progress.completedIds.includes(puzzle.id);

    return matchesSearch && matchesCategory && matchesDifficulty && matchesCompleted;
  });

  return (
    <div className="min-h-screen bg-slate-950 relative text-slate-100 flex flex-col font-sans overflow-hidden">
      {/* Background glow ambiance matching design */}
      <div className="absolute top-[-100px] left-[-100px] w-96 h-96 bg-indigo-600/20 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-100px] right-[-100px] w-[500px] h-[500px] bg-emerald-600/10 rounded-full blur-[150px] pointer-events-none" />

      {/* Modern sticky Navbar */}
      <Navbar
        score={progress.score}
        streak={progress.streak}
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
          setSelectedPuzzle(null); // Close active viewer when switching tabs
        }}
        completedCount={progress.completedIds.length}
        totalCount={puzzles.length}
      />

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8 md:px-8 z-10">
        {selectedPuzzle ? (
          /* Active Puzzle Solver View */
          <PuzzleViewer
            puzzle={selectedPuzzle}
            isCompleted={progress.completedIds.includes(selectedPuzzle.id)}
            onSolve={handleSolvePuzzle}
            onClose={() => setSelectedPuzzle(null)}
          />
        ) : (
          /* Main Tab Views */
          <AnimatePresence mode="wait">
            {activeTab === 'puzzles' && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-8"
              >
                {/* Daily Challenge Banner */}
                {dailyPuzzle && (
                  <div className="glass-panel p-8 rounded-3xl relative overflow-hidden border border-indigo-500/30 shadow-2xl shadow-indigo-500/10">
                    <div className="absolute top-0 right-0 w-80 h-80 bg-indigo-600/10 rounded-full blur-[100px] pointer-events-none" />
                    <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative">
                      <div className="space-y-2">
                        <div className="flex items-center gap-2 text-indigo-400 font-mono text-xs font-bold uppercase tracking-wider">
                          <Flame className="w-4 h-4 text-orange-500 animate-pulse" />
                          Kunlik Jumboq (Daily Challenge)
                        </div>
                        <h2 className="text-xl md:text-2xl font-bold font-display text-white">
                          {dailyPuzzle.title}
                        </h2>
                        <p className="text-xs text-slate-400 max-w-xl font-sans line-clamp-2">
                          {dailyPuzzle.description}
                        </p>
                      </div>

                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <span className="text-[10px] text-slate-500 font-semibold font-mono block uppercase tracking-wider">MUKOFOT</span>
                          <span className="text-base font-bold text-indigo-400 font-mono">
                            +{dailyPuzzle.points + 10} XP
                          </span>
                        </div>
                        <button
                          onClick={() => setSelectedPuzzle(dailyPuzzle)}
                          className="flex items-center gap-2 px-8 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-2xl transition-all shadow-lg shadow-indigo-600/30 active:scale-95 uppercase tracking-widest text-xs cursor-pointer"
                        >
                          <Play className="w-4 h-4 fill-white" />
                          <span>Hozir yechish</span>
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {/* Filter and Search Bar controls */}
                <div className="glass-panel p-6 rounded-3xl flex flex-col md:flex-row gap-4 items-center justify-between shadow-2xl border border-white/10">
                  <div className="relative w-full md:w-80">
                    <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Qidirish (Nomi yoki tavsifi boʻyicha)..."
                      className="w-full pl-10 pr-4 py-3 rounded-2xl glass-input text-xs"
                    />
                  </div>

                  {/* Dropdown Filters */}
                  <div className="flex items-center gap-3 flex-wrap w-full md:w-auto justify-end">
                    {/* Category Selector */}
                    <div className="flex items-center gap-1 bg-slate-900/50 p-2 px-3 rounded-2xl border border-white/10">
                      <span className="text-[10px] font-mono text-slate-500 font-semibold px-2 uppercase tracking-wider">Mavzu:</span>
                      <select
                        value={selectedCategory}
                        onChange={(e) => setSelectedCategory(e.target.value as Category | 'all')}
                        className="bg-transparent text-xs text-slate-200 font-medium focus:outline-none pr-4 cursor-pointer"
                      >
                        <option value="all">Barchasi</option>
                        <option value="Mantiq">Mantiq</option>
                        <option value="Riyoziyot">Riyoziyot</option>
                        <option value="Detektiv">Detektiv</option>
                        <option value="Topishmoq">Topishmoq</option>
                        <option value="Kriptogramma">Kriptogramma</option>
                      </select>
                    </div>

                    {/* Difficulty Selector */}
                    <div className="flex items-center gap-1 bg-slate-900/50 p-2 px-3 rounded-2xl border border-white/10">
                      <span className="text-[10px] font-mono text-slate-500 font-semibold px-2 uppercase tracking-wider">Daraja:</span>
                      <select
                        value={selectedDifficulty}
                        onChange={(e) => setSelectedDifficulty(e.target.value as Difficulty | 'all')}
                        className="bg-transparent text-xs text-slate-200 font-medium focus:outline-none pr-4 cursor-pointer"
                      >
                        <option value="all">Barchasi</option>
                        <option value="Oson">Oson</option>
                        <option value="Oʻrtacha">Oʻrtacha</option>
                        <option value="Qiyin">Qiyin</option>
                      </select>
                    </div>

                    {/* Uncompleted checkbox toggle */}
                    <button
                      onClick={() => setShowUncompletedOnly(!showUncompletedOnly)}
                      className={`flex items-center gap-1.5 px-5 py-3 rounded-2xl border text-xs font-semibold cursor-pointer transition-colors ${
                        showUncompletedOnly
                          ? 'bg-indigo-500/15 border-indigo-500/30 text-indigo-300'
                          : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      <Check className={`w-3.5 h-3.5 ${showUncompletedOnly ? 'opacity-100' : 'opacity-0'}`} />
                      <span>Yechilmaganlar</span>
                    </button>
                  </div>
                </div>

                {/* Grid list of filtered puzzles */}
                {filteredPuzzles.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredPuzzles.map((puzzle) => (
                      <PuzzleCard
                        key={puzzle.id}
                        puzzle={puzzle}
                        isCompleted={progress.completedIds.includes(puzzle.id)}
                        onSelect={setSelectedPuzzle}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="glass-panel p-12 text-center rounded-3xl space-y-3">
                    <Brain className="w-12 h-12 text-slate-500 mx-auto opacity-40" />
                    <h3 className="text-lg font-bold text-slate-300 font-display">Boshqotirmalar topilmadi</h3>
                    <p className="text-xs text-slate-400 max-w-sm mx-auto font-sans">
                      Kechirasiz, tanlangan filtrlar yoki qidiruv soʻzi boʻyicha mos keladigan biror jumboq topilmadi. Qayta urinib koʻring.
                    </p>
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'stats' && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
                className="space-y-6"
              >
                <StatsDashboard progress={progress} totalPuzzles={puzzles.length} />

                {/* Risk Area: Reset option */}
                <div className="glass-panel p-6 rounded-2xl border border-red-500/10 flex flex-col sm:flex-row items-center justify-between gap-4 mt-8 bg-red-950/5">
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-red-400 flex items-center gap-1.5 font-display">
                      <AlertTriangle className="w-4 h-4" />
                      Xavfli hudud (Danger Zone)
                    </h4>
                    <p className="text-[11px] text-slate-400 font-sans">
                      Platformadagi barcha taraqqiyotingiz, olingan ballar va yaratilgan maxsus topishmoqlarni butunlay oʻchirish.
                    </p>
                  </div>
                  <button
                    onClick={handleResetProgress}
                    className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 rounded-xl border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer font-mono"
                  >
                    <RotateCcw className="w-4 h-4" /> Progressni tiklash
                  </button>
                </div>
              </motion.div>
            )}

            {activeTab === 'workshop' && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.3 }}
              >
                <Workshop onAddPuzzle={handleAddCustomPuzzle} />
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </main>

      <footer className="border-t border-white/5 py-6 mt-12 bg-slate-950/40 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 space-y-2">
          <p className="font-mono">
            Logika Puzzle Platform — Crafted with pristine Glassmorphic design.
          </p>
          <p className="text-[10px] text-slate-600">
            &copy; 2026 Mantiqiy Boshqotirmalar. Barcha huquqlar himoyalangan.
          </p>
        </div>
      </footer>
    </div>
  );
}
