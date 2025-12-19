
import React from 'react';
import { Attempt } from '../types';

interface ResultsOverlayProps {
  attempts: Attempt[];
  average: number;
  onRestart: () => void;
}

const ResultsOverlay: React.FC<ResultsOverlayProps> = ({ attempts, average, onRestart }) => {
  return (
    <div className="absolute inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-xl cursor-auto">
      <div className="bg-neutral-900 border border-white/10 p-8 rounded-2xl shadow-2xl max-w-md w-full animate-in fade-in zoom-in duration-300">
        <h2 className="text-2xl font-bold text-white mb-6 text-center tracking-tight border-b border-white/10 pb-4">空间定位数据分析报告</h2>
        
        <div className="space-y-3 mb-8">
          <div className="flex justify-between items-center text-white/40 text-xs uppercase tracking-widest pb-2 border-b border-white/5">
            <span>采样序列</span>
            <span>欧氏偏差 (Pixel)</span>
          </div>
          <div className="max-h-52 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-white/10">
            {attempts.map((attempt) => (
              <div key={attempt.id} className="flex justify-between items-center py-1.5 border-b border-white/5 last:border-0">
                <span className="text-white/40 text-sm font-mono">T-{attempt.id.toString().padStart(2, '0')}</span>
                <span className="text-white font-mono text-sm">{attempt.error.toFixed(2)}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-blue-600/10 border border-blue-500/20 rounded-xl p-5 mb-8 text-center">
          <p className="text-blue-400 text-[10px] uppercase tracking-[0.2em] font-semibold mb-2 opacity-80">平均位置偏差 (Mean Deviation)</p>
          <div className="flex items-baseline justify-center">
            <span className="text-5xl font-black text-white font-mono leading-none tracking-tighter">{average.toFixed(2)}</span>
            <span className="text-blue-400/50 text-sm ml-2 font-mono">px</span>
          </div>
        </div>

        <button 
          onClick={onRestart}
          className="w-full py-4 bg-white text-black font-bold text-sm uppercase tracking-widest rounded-xl hover:bg-neutral-200 transition-all active:scale-[0.98] duration-150"
        >
          重新启动采样序列
        </button>
      </div>
    </div>
  );
};

export default ResultsOverlay;
