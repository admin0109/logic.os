import React, { useState, useEffect } from 'react';
import { ArrowLeft, Award, HelpCircle, CheckCircle2, AlertCircle, RefreshCw, Star, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Puzzle } from '../types';
import LogicGridHelper from './LogicGridHelper';
import { playSuccessSound, playFailureSound, playHintSound } from '../utils/audio';

interface PuzzleViewerProps {
  puzzle: Puzzle;
  isCompleted: boolean;
  onSolve: (puzzleId: string, points: number) => void;
  onClose: () => void;
}

export default function PuzzleViewer({
  puzzle,
  isCompleted,
  onSolve,
  onClose,
}: PuzzleViewerProps) {
  const [inputValue, setInputValue] = useState('');
  const [selectedChoice, setSelectedChoice] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<'success' | 'failure' | null>(null);
  const [shake, setShake] = useState(false);
  const [sparkles, setSparkles] = useState<Array<{ id: number; left: number; top: number }>>([]);

  // Clear states when puzzle changes
  useEffect(() => {
    setInputValue('');
    setSelectedChoice('');
    setShowHint(false);
    setFeedback(null);
    setShake(false);
    setSparkles([]);
  }, [puzzle]);

  // Create custom CSS sparkles on success
  const triggerSparkles = () => {
    const list = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      left: Math.random() * 80 + 10, // inside 10% - 90%
      top: Math.random() * 80 + 10,
    }));
    setSparkles(list);
    setTimeout(() => setSparkles([]), 900);
  };

  const checkAnswer = (answerToTest: string) => {
    if (!answerToTest.trim()) return;

    // Standardize casing & spaces for robust check
    const formattedGuess = answerToTest.trim().toLowerCase();
    
    // Check baseline answer or variations
    const isCorrect = 
      formattedGuess === puzzle.answer.toLowerCase() ||
      puzzle.acceptedAnswers.some(v => v.trim().toLowerCase() === formattedGuess);

    if (isCorrect) {
      playSuccessSound();
      setFeedback('success');
      triggerSparkles();
      onSolve(puzzle.id, puzzle.points);
    } else {
      playFailureSound();
      setFeedback('failure');
      setShake(true);
      setTimeout(() => setShake(false), 500);
    }
  };

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    checkAnswer(inputValue);
  };

  const handleChoiceSubmit = () => {
    checkAnswer(selectedChoice);
  };

  const handleHintRequest = () => {
    if (!showHint) {
      playHintSound();
      setShowHint(true);
    }
  };

  const handleReset = () => {
    setInputValue('');
    setSelectedChoice('');
    setFeedback(null);
  };

  return (
    <div className="relative max-w-4xl mx-auto space-y-6 px-1 py-2">
      {/* Return to list */}
      <button
        onClick={onClose}
        className="flex items-center gap-2 text-sm text-slate-400 hover:text-white transition-colors py-2 group cursor-pointer"
      >
        <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
        <span>Barcha boshqotirmalarga qaytish</span>
      </button>

      {/* Main Glassmorphic Panel */}
      <motion.div
        animate={shake ? { x: [-10, 10, -8, 8, -5, 5, 0] } : {}}
        transition={{ duration: 0.4 }}
        className={`glass-panel p-6 md:p-8 rounded-3xl relative overflow-hidden shadow-2xl ${
          isCompleted || feedback === 'success' ? 'border-emerald-500/20 bg-emerald-950/5' : ''
        }`}
      >
        {/* Glow ambient effects */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl -mr-16 -mt-16 pointer-events-none" />
        {isCompleted && (
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -ml-16 -mb-16 pointer-events-none" />
        )}

        {/* Dynamic Sparkle Overlay on success */}
        <AnimatePresence>
          {sparkles.map((sp) => (
            <div
              key={sp.id}
              className="absolute pointer-events-none text-amber-300 sparkle-effect"
              style={{ left: `${sp.left}%`, top: `${sp.top}%` }}
            >
              <Star className="w-5 h-5 fill-amber-300" />
            </div>
          ))}
        </AnimatePresence>

        {/* Header Metadata */}
        <div className="flex items-center justify-between gap-4 flex-wrap pb-4 border-b border-white/5">
          <div className="flex items-center gap-2">
            <span className="text-xs bg-indigo-500/10 text-indigo-300 border border-indigo-500/20 px-3 py-1 rounded-full font-semibold">
              {puzzle.category}
            </span>
            <span className="text-xs font-mono bg-slate-800/80 text-slate-300 border border-white/5 px-3 py-0.5 rounded">
              {puzzle.difficulty}
            </span>
          </div>

          <div className="flex items-center gap-1 text-sm font-bold font-mono text-indigo-400 bg-indigo-500/5 px-3 py-1.5 rounded-xl border border-indigo-500/15 shadow-inner">
            <Award className="w-4 h-4" />
            <span>+{puzzle.points} XP Mukofot</span>
          </div>
        </div>

        {/* Title and Puzzle Description */}
        <div className="space-y-4 my-6">
          <h2 className="text-2xl font-bold font-display text-white tracking-tight">
            {puzzle.title}
          </h2>
          <div className="text-slate-300 leading-relaxed text-sm md:text-base whitespace-pre-line font-sans p-4 bg-slate-950/20 rounded-2xl border border-white/5 shadow-inner">
            {puzzle.description}
          </div>
        </div>

        {/* Optional Deductions Aid Grid Helper */}
        {puzzle.interactiveType === 'grid' && puzzle.gridOptions && (
          <LogicGridHelper
            rows={puzzle.gridOptions.rows}
            cols={puzzle.gridOptions.cols}
          />
        )}

        {/* Solution Input Area */}
        <div className="border-t border-white/5 pt-6 mt-6">
          <h3 className="text-xs font-bold font-mono uppercase tracking-widest text-slate-400 mb-4 flex items-center gap-1.5">
            <Info className="w-4 h-4 text-indigo-400" />
            Javobingizni kiriting
          </h3>

          {/* Render inputs based on puzzle.interactiveType */}
          {isCompleted || feedback === 'success' ? (
            /* Puzzle Solved View */
            <div className="space-y-6">
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-emerald-400 mt-0.5 flex-shrink-0 animate-bounce" />
                <div>
                  <h4 className="text-sm font-bold text-white font-display">Barakalla! Javobingiz toʻgʻri.</h4>
                  <p className="text-xs text-slate-300 mt-1 font-sans">
                    Siz ushbu mantiqiy jumbogʻni muvaffaqiyatli hal qildingiz va <strong className="text-emerald-400 font-mono font-bold">+{puzzle.points} XP</strong> ball oldingiz!
                  </p>
                </div>
              </div>

              {/* Aha! Explanation Box */}
              <div className="p-5 bg-indigo-950/20 border border-white/10 rounded-2xl space-y-2">
                <h4 className="text-xs font-bold font-mono uppercase tracking-wider text-indigo-400">
                  Mantiqiy Tahlil (Yechim Yoʻli):
                </h4>
                <p className="text-xs md:text-sm text-slate-200 leading-relaxed font-sans whitespace-pre-line">
                  {puzzle.explanation}
                </p>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <button
                  onClick={onClose}
                  className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-2xl text-xs transition-all cursor-pointer uppercase tracking-wider"
                >
                  Keyingi boshqotirmaga oʻtish
                </button>
                <button
                  onClick={handleReset}
                  className="flex items-center gap-1.5 px-5 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-2xl transition-all text-xs font-mono cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5 animate-spin-slow" /> Qayta sinab koʻrish
                </button>
              </div>
            </div>
          ) : (
            /* Active Solving Zone */
            <div className="space-y-6">
              {puzzle.interactiveType === 'choice' && puzzle.choices ? (
                /* Interactive Multiple Choice Options */
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {puzzle.choices.map((choice) => (
                    <button
                      key={choice}
                      type="button"
                      onClick={() => setSelectedChoice(choice)}
                      className={`p-4 rounded-2xl border text-sm font-semibold text-center transition-all duration-200 cursor-pointer ${
                        selectedChoice === choice
                          ? 'bg-indigo-500/20 border-indigo-500 text-indigo-300 shadow-md shadow-indigo-500/10'
                          : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {choice}
                    </button>
                  ))}
                </div>
              ) : (
                /* Interactive Text Input Box with Vibrant Palette Design */
                <form onSubmit={handleTextSubmit} className="flex gap-3">
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="JAVOBINGIZNI SHUYERGA YOZING..."
                    className="w-full bg-slate-900/50 border-2 border-white/10 rounded-2xl px-6 py-5 text-xl font-mono focus:border-indigo-500 focus:outline-none transition-colors placeholder:text-slate-700 tracking-widest uppercase"
                    disabled={feedback === 'success'}
                  />
                </form>
              )}

              {/* Action and Hint Controls */}
              <div className="flex items-center justify-between gap-4 flex-wrap pt-2">
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={puzzle.interactiveType === 'choice' ? handleChoiceSubmit : () => checkAnswer(inputValue)}
                    className="px-8 py-4 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold transition-all shadow-lg shadow-indigo-600/30 active:scale-95 uppercase tracking-widest text-xs cursor-pointer"
                  >
                    Tekshirish
                  </button>

                  <button
                    type="button"
                    onClick={handleHintRequest}
                    className={`flex items-center gap-1.5 text-xs font-semibold px-6 py-4 rounded-2xl transition-all cursor-pointer ${
                      showHint
                        ? 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                        : 'bg-white/5 hover:bg-white/10 border border-white/10 text-white'
                    }`}
                  >
                    <HelpCircle className="w-4 h-4" />
                    <span>Yordam olish (Hint)</span>
                  </button>
                </div>

                {feedback === 'failure' && (
                  <div className="flex items-center gap-1.5 text-rose-400 text-xs font-sans animate-pulse">
                    <AlertCircle className="w-4 h-4" />
                    <span>Notoʻgʻri! Qayta urinib koʻring.</span>
                  </div>
                )}
              </div>

              {/* Elegant Hint Reveal Panel */}
              <AnimatePresence>
                {showHint && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="p-4 bg-amber-500/5 border border-amber-500/20 rounded-2xl text-xs text-amber-300 leading-relaxed font-sans"
                  >
                    <strong className="block mb-1 text-amber-400 uppercase tracking-wider font-mono">
                      Koʻrsatma / Yordam:
                    </strong>
                    {puzzle.hint}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
