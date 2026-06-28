import React, { useState } from 'react';
import { HelpCircle, RefreshCw } from 'lucide-react';

interface LogicGridHelperProps {
  rows: string[];
  cols: string[];
}

type GridState = 'empty' | 'no' | 'yes';

export default function LogicGridHelper({ rows, cols }: LogicGridHelperProps) {
  // Matrix state
  const [matrix, setMatrix] = useState<Record<string, GridState>>({});

  const toggleCell = (row: string, col: string) => {
    const key = `${row}-${col}`;
    const current = matrix[key] || 'empty';
    let next: GridState = 'empty';
    if (current === 'empty') next = 'no';
    else if (current === 'no') next = 'yes';
    else next = 'empty';

    setMatrix({
      ...matrix,
      [key]: next,
    });
  };

  const clearGrid = () => {
    setMatrix({});
  };

  return (
    <div className="mt-6 p-4 rounded-xl bg-slate-900/40 border border-white/5 shadow-inner">
      <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-indigo-400" />
          <h4 className="text-xs font-semibold uppercase tracking-wider text-indigo-300 font-mono">
            Mantiqiy Jadval Yordamchisi (Deductions Aid)
          </h4>
        </div>
        <button
          onClick={clearGrid}
          className="flex items-center gap-1.5 text-[10px] font-mono font-medium text-slate-400 hover:text-white px-2 py-1 rounded bg-slate-800/40 border border-white/5 transition-colors cursor-pointer"
        >
          <RefreshCw className="w-3 h-3" />
          Tozalash
        </button>
      </div>

      <p className="text-[11px] text-slate-400 mb-4 leading-relaxed font-sans">
        Ushbu yordamchi jadvaldan maʼlumotlarni bir-biriga moslash uchun foydalaning. Kataklarni bosing:
        <span className="inline-flex items-center gap-1 mx-1 px-1 bg-rose-500/10 text-rose-400 rounded border border-rose-500/20 text-[10px]">❌ Mos emas</span> yoki
        <span className="inline-flex items-center gap-1 mx-1 px-1 bg-emerald-500/10 text-emerald-400 rounded border border-emerald-500/20 text-[10px]">✔ Mos keladi</span>.
      </p>

      <div className="overflow-x-auto pb-2">
        <table className="min-w-full text-center border-collapse">
          <thead>
            <tr>
              <th className="p-2 border border-white/5 text-[11px] font-medium text-slate-400 text-left bg-slate-950/20 font-mono">
                Xususiyatlar
              </th>
              {cols.map((col) => (
                <th
                  key={col}
                  className="p-2 border border-white/5 text-[11px] font-medium text-slate-300 bg-slate-950/30 min-w-[70px] max-w-[100px] truncate font-mono"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row}>
                <td className="p-2 border border-white/5 text-xs font-semibold text-slate-300 text-left bg-slate-950/10 min-w-[80px] max-w-[120px] truncate">
                  {row}
                </td>
                {cols.map((col) => {
                  const state = matrix[`${row}-${col}`] || 'empty';
                  return (
                    <td
                      key={col}
                      onClick={() => toggleCell(row, col)}
                      className="p-1 border border-white/5 bg-slate-950/10 hover:bg-slate-800/20 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center justify-center h-8 w-full rounded">
                        {state === 'empty' && (
                          <span className="text-slate-600 font-mono text-xs opacity-30">•</span>
                        )}
                        {state === 'no' && (
                          <span className="text-rose-500 font-bold text-sm drop-shadow-[0_0_8px_rgba(239,68,68,0.4)]">
                            ❌
                          </span>
                        )}
                        {state === 'yes' && (
                          <span className="text-emerald-500 font-bold text-sm drop-shadow-[0_0_8px_rgba(16,185,129,0.4)]">
                            ✔
                          </span>
                        )}
                      </div>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
