
import React, { useState, useEffect } from 'react';
import { generateLovePoem } from '../../services/geminiService';

const Future: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [stars, setStars] = useState<{ x: number, y: number }[]>([]);
  const [prophecy, setProphecy] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const addStar = (e: React.MouseEvent) => {
    if (stars.length >= 12) return;
    setStars([...stars, { x: e.clientX, y: e.clientY }]);
  };

  const getProphecy = async () => {
    if (stars.length < 3) return;
    setLoading(true);
    const result = await generateLovePoem("Shared future, cosmic destiny, growing old together, constellations", "visionary");
    setProphecy(result);
    setLoading(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#020205] flex flex-col items-center justify-center fade-in overflow-hidden" onClick={addStar}>
      <div className="absolute inset-0 pointer-events-none">
        <svg className="w-full h-full">
          {stars.map((star, i) => (
            <React.Fragment key={i}>
              <circle cx={star.x} cy={star.y} r="3" fill="#fbbf24" className="animate-pulse">
                <animate attributeName="r" values="2;4;2" dur="2s" repeatCount="indefinite" />
              </circle>
              {i > 0 && (
                <line 
                  x1={stars[i-1].x} y1={stars[i-1].y} 
                  x2={star.x} y2={star.y} 
                  stroke="rgba(251, 191, 36, 0.2)" 
                  strokeWidth="1" 
                />
              )}
            </React.Fragment>
          ))}
        </svg>
      </div>

      <div className="relative z-10 text-center space-y-8 px-6 pointer-events-none">
        {!prophecy ? (
          <div className="space-y-4">
            <h2 className="text-4xl font-serif text-amber-100 italic">绘制星图</h2>
            <p className="text-slate-500 text-sm tracking-widest uppercase">点击屏幕，种下我们未来的每一颗星 ({stars.length}/12)</p>
            {stars.length >= 3 && (
              <button 
                onClick={(e) => { e.stopPropagation(); getProphecy(); }}
                className="mt-8 pointer-events-auto px-10 py-4 bg-amber-500/10 border border-amber-500/30 rounded-full text-amber-200 text-sm tracking-widest hover:bg-amber-500/20 transition-all"
              >
                {loading ? '星象读取中...' : '揭晓未来的预言'}
              </button>
            )}
          </div>
        ) : (
          <div className="max-w-xl mx-auto space-y-6 fade-in pointer-events-auto">
             <h3 className="text-amber-500 font-serif text-xl italic tracking-widest">—— 未来的预言 ——</h3>
             <p className="text-xl md:text-2xl text-slate-200 font-light leading-relaxed font-serif italic">
               {prophecy}
             </p>
             <button 
               onClick={(e) => { e.stopPropagation(); setProphecy(''); setStars([]); }}
               className="text-slate-500 text-xs tracking-widest hover:text-white uppercase mt-12"
             >
               重新绘制
             </button>
          </div>
        )}
      </div>

      <button 
        onClick={(e) => { e.stopPropagation(); onBack(); }}
        className="absolute bottom-12 px-8 py-3 rounded-full border border-white/10 text-xs tracking-widest hover:bg-white/5 transition-all z-[60]"
      >
        向未来出发
      </button>
    </div>
  );
};

export default Future;
