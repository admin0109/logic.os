import React, { useState } from 'react';
import { PlusCircle, CheckCircle, Info, HelpCircle } from 'lucide-react';
import { Puzzle, Category, Difficulty } from '../types';

interface WorkshopProps {
  onAddPuzzle: (puzzle: Puzzle) => void;
}

export default function Workshop({ onAddPuzzle }: WorkshopProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<Category>('Mantiq');
  const [difficulty, setDifficulty] = useState<Difficulty>('Oson');
  const [hint, setHint] = useState('');
  const [answer, setAnswer] = useState('');
  const [variations, setVariations] = useState('');
  const [explanation, setExplanation] = useState('');
  const [points, setPoints] = useState(15);
  const [success, setSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !description || !answer || !explanation) {
      alert('Iltimos, barcha majburiy maydonlarni toʻldiring!');
      return;
    }

    // Split variations by comma and clean them
    const acceptedAnswers = variations
      ? variations.split(',').map((v) => v.trim()).filter((v) => v.length > 0)
      : [answer];

    // Build puzzle
    const newPuzzle: Puzzle = {
      id: `custom-${Date.now()}`,
      title,
      description,
      category,
      difficulty,
      hint: hint || 'Maxsus yordam mavjud emas.',
      answer,
      acceptedAnswers: Array.from(new Set([answer, ...acceptedAnswers])),
      explanation,
      points,
      interactiveType: 'text',
    };

    onAddPuzzle(newPuzzle);
    setSuccess(true);
    setTimeout(() => setSuccess(false), 4000);

    // Reset Form
    setTitle('');
    setDescription('');
    setHint('');
    setAnswer('');
    setVariations('');
    setExplanation('');
    setPoints(15);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="space-y-2">
        <h2 className="text-xl font-bold font-display text-white">Yangi Boshqotirma Yaratish Ustaxonasi</h2>
        <p className="text-xs text-slate-400">
          Bu yerda oʻzingizning ijodingiz mahsulini platformaga qoʻshishingiz mumkin. Yaratilgan savollar darhol roʻyxatda aks etadi va ballarni toʻplashga xizmat qiladi.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="glass-panel p-6 md:p-8 rounded-3xl space-y-6">
        {success && (
          <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-xl flex items-center gap-3 text-xs font-semibold animate-fade-in">
            <CheckCircle className="w-5 h-5 flex-shrink-0" />
            <span>Muvaffaqiyatli! Yangi boshqotirma yaratildi va roʻyxatga qoʻshildi.</span>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Title */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300 font-mono">
              Boshqotirma Nomi <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Masalan: Tungi qulf kaliti"
              className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
            />
          </div>

          {/* Points */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300 font-mono">XP Mukofoti</label>
            <select
              value={points}
              onChange={(e) => setPoints(Number(e.target.value))}
              className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
            >
              <option value={10}>10 XP (Oson savollar)</option>
              <option value={15}>15 XP (Oʻrtacha savollar)</option>
              <option value={20}>20 XP (Murakkablar)</option>
              <option value={30}>30 XP (Usta jumbogʻi)</option>
            </select>
          </div>

          {/* Category */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300 font-mono">Mavzu / Yoʻnalish</label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as Category)}
              className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
            >
              <option value="Mantiq">Mantiqiy Deduksiya</option>
              <option value="Riyoziyot">Matematika & Riyoziyot</option>
              <option value="Detektiv">Kriminalistik Detektiv</option>
              <option value="Topishmoq">Klassik Topishmoqlar</option>
              <option value="Kriptogramma">Shifrlash & Kodlar</option>
            </select>
          </div>

          {/* Difficulty */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300 font-mono">Qiyinchilik Darajasi</label>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value as Difficulty)}
              className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
            >
              <option value="Oson">Oson</option>
              <option value="Oʻrtacha">Oʻrtacha</option>
              <option value="Qiyin">Qiyin</option>
            </select>
          </div>
        </div>

        {/* Description / Question */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-300 font-mono">
            Boshqotirma Savoli (Tavsif) <span className="text-rose-500">*</span>
          </label>
          <textarea
            required
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Jumboqning toʻliq mazmunini va savolini yozing..."
            className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Primary Answer */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300 font-mono">
              Toʻgʻri Javob <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              required
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              placeholder="Bir soʻzli yoki raqamli asosiy javob"
              className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
            />
          </div>

          {/* Accepted variations */}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-slate-300 font-mono flex items-center gap-1">
              Muqobil javoblar (Vergül bilan ajrating)
              <HelpCircle className="w-3.5 h-3.5 text-indigo-400 cursor-help" title="Foydalanuvchi yozishi mumkin boʻlgan oʻxshash soʻzlar" />
            </label>
            <input
              type="text"
              value={variations}
              onChange={(e) => setVariations(e.target.value)}
              placeholder="Masalan: 47 kun, qirq yetti, 47"
              className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
            />
          </div>
        </div>

        {/* Hint */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-300 font-mono">Koʻrsatma / Hint</label>
          <input
            type="text"
            value={hint}
            onChange={(e) => setHint(e.target.value)}
            placeholder="Yechishni osonlashtiradigan kichik yordamchi fikr"
            className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
          />
        </div>

        {/* Explanation */}
        <div className="space-y-1">
          <label className="text-xs font-semibold text-slate-300 font-mono">
            Tahlil & Yechim Izohi (Explanation) <span className="text-rose-500">*</span>
          </label>
          <textarea
            required
            rows={3}
            value={explanation}
            onChange={(e) => setExplanation(e.target.value)}
            placeholder="Nega aynan ushbu javob toʻgʻriligi boʻyicha mantiqiy tushuntirish..."
            className="w-full px-4 py-2.5 rounded-xl glass-input text-xs"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full flex items-center justify-center gap-2 py-4 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-2xl transition-all shadow-lg shadow-indigo-600/30 active:scale-95 uppercase tracking-widest text-xs cursor-pointer"
        >
          <PlusCircle className="w-4 h-4" />
          <span>Boshqotirmani yaratish</span>
        </button>
      </form>
    </div>
  );
}
