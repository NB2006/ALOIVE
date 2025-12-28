
import React, { useState, useEffect, useCallback } from 'react';
import StarField from './components/StarField';
import SecretMessage from './components/SecretMessage';
import FirstEncounter from './components/mini/FirstEncounter';
import Resonance from './components/mini/Resonance';
import Companionship from './components/mini/Companionship';
import Future from './components/mini/Future';
import { generateLovePoem } from './services/geminiService';
import { AppStage } from './types';

type MiniAppType = 'none' | 'encounter' | 'resonance' | 'companionship' | 'future';

const App: React.FC = () => {
  const [stage, setStage] = useState<AppStage>('entry');
  const [activeMini, setActiveMini] = useState<MiniAppType>('none');
  const [poem, setPoem] = useState<string>('');
  const [loadingPoem, setLoadingPoem] = useState(false);
  const [name, setName] = useState('');
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleStart = () => {
    setStage('journey');
  };

  const createPoem = async () => {
    setLoadingPoem(true);
    const result = await generateLovePoem(`Love for ${name}, eternity, stars, silence`, 'sophisticated');
    setPoem(result || "众星归位，而你是我唯一的引力。");
    setLoadingPoem(false);
    setStage('poet');
  };

  const renderMiniApp = () => {
    switch (activeMini) {
      case 'encounter': return <FirstEncounter onBack={() => setActiveMini('none')} />;
      case 'resonance': return <Resonance onBack={() => setActiveMini('none')} />;
      case 'companionship': return <Companionship onBack={() => setActiveMini('none')} />;
      case 'future': return <Future onBack={() => setActiveMini('none')} />;
      default: return null;
    }
  };

  return (
    <div className="relative min-h-screen text-slate-100 selection:bg-amber-200 selection:text-black overflow-hidden bg-black">
      <StarField />
      
      {/* Dynamic Cursor Light Effect */}
      <div 
        className="fixed w-[600px] h-[600px] pointer-events-none z-10 transition-transform duration-300 ease-out opacity-20"
        style={{
          background: 'radial-gradient(circle, rgba(212, 175, 55, 0.1) 0%, transparent 70%)',
          transform: `translate(${mousePos.x - 300}px, ${mousePos.y - 300}px)`,
        }}
      />

      {activeMini !== 'none' && renderMiniApp()}

      <main className={`relative z-20 flex flex-col items-center justify-center min-h-screen px-6 py-12 transition-all duration-700 ${activeMini !== 'none' ? 'opacity-0 scale-95 pointer-events-none' : 'opacity-100 scale-100'}`}>
        
        {stage === 'entry' && (
          <div className="text-center fade-in space-y-8 max-w-2xl">
            <div className="inline-block p-1 border border-amber-500/20 rounded-full mb-4">
              <div className="px-4 py-1 text-xs uppercase tracking-[0.3em] text-amber-500/60 font-medium">
                Eternal Muse presents
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-serif font-light tracking-tight leading-tight">
              拾光 <span className="italic text-amber-200">之旅</span>
            </h1>
            <p className="text-slate-400 font-light max-w-md mx-auto leading-relaxed">
              在这个被代码构建的世界里，有些情感无法被数字化。这不仅是一个网页，是一份关于时间的见证。
            </p>
            <button 
              onClick={handleStart}
              className="mt-12 group relative px-10 py-4 overflow-hidden border border-amber-500/30 rounded-full transition-all hover:border-amber-400 gold-glow"
            >
              <span className="relative z-10 text-amber-100 group-hover:text-white transition-colors tracking-widest uppercase text-sm">
                开启扉页
              </span>
              <div className="absolute inset-0 bg-amber-500/0 group-hover:bg-amber-500/5 transition-colors" />
            </button>
          </div>
        )}

        {stage === 'journey' && (
          <div className="max-w-4xl w-full fade-in space-y-24 py-20">
            <section className="text-center space-y-12">
              <h2 className="text-3xl md:text-4xl font-serif">关于我们的 <SecretMessage label="琐碎" hiddenText="珍贵点滴" /></h2>
              <div className="grid md:grid-cols-2 gap-8">
                {[
                  { id: 'encounter', t: "初见", c: "那一刻的空气是微甜的，世界仿佛按下了静音键。" },
                  { id: 'resonance', t: "共鸣", c: "我们发现彼此灵魂深处那些细小的缺口，完美契合。" },
                  { id: 'companionship', t: "陪伴", c: "在沉默中，我听见了最动听的告白。" },
                  { id: 'future', t: "未来", c: "星图已经绘就，每一颗星辰都有你的名字。" }
                ].map((item) => (
                  <div 
                    key={item.id} 
                    onClick={() => setActiveMini(item.id as MiniAppType)}
                    className="p-8 border border-white/5 bg-white/5 backdrop-blur-sm rounded-2xl hover:bg-white/10 transition-all hover:-translate-y-1 group cursor-pointer"
                  >
                    <div className="flex justify-between items-center mb-4">
                      <h3 className="text-amber-200 font-serif text-xl italic">{item.t}</h3>
                      <div className="w-8 h-8 rounded-full border border-amber-500/20 flex items-center justify-center group-hover:border-amber-500/50 transition-colors">
                        <span className="text-amber-500 text-xs">→</span>
                      </div>
                    </div>
                    <p className="text-slate-400 font-light leading-relaxed group-hover:text-slate-200 transition-colors text-left">{item.c}</p>
                    <div className="mt-4 text-[10px] uppercase tracking-[0.2em] text-amber-500/40 opacity-0 group-hover:opacity-100 transition-opacity">点击进入互动体验</div>
                  </div>
                ))}
              </div>
            </section>

            <section className="text-center space-y-10 pt-12 border-t border-white/10">
              <div className="space-y-4">
                <h3 className="text-2xl font-serif italic text-amber-100">为我写一首诗</h3>
                <p className="text-slate-400 text-sm">请输入你的名字，让星辰为你起笔</p>
              </div>
              <div className="max-w-xs mx-auto space-y-6">
                <input 
                  type="text" 
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="致：那个人"
                  className="w-full bg-transparent border-b border-amber-500/30 py-2 px-4 focus:outline-none focus:border-amber-400 transition-all text-center text-xl font-serif text-amber-500"
                />
                <button 
                  onClick={createPoem}
                  disabled={!name || loadingPoem}
                  className="w-full py-4 rounded-full border border-amber-500/40 text-sm tracking-widest hover:bg-amber-500/10 disabled:opacity-30 transition-all active:scale-95"
                >
                  {loadingPoem ? '正在凝结星尘...' : '生成专属诗篇'}
                </button>
              </div>
            </section>
          </div>
        )}

        {stage === 'poet' && (
          <div className="max-w-2xl w-full fade-in text-center space-y-12">
            <div className="p-12 md:p-20 border border-amber-500/20 bg-gradient-to-tr from-slate-950 to-black rounded-[40px] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/5 blur-3xl rounded-full" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-amber-500/5 blur-3xl rounded-full" />
              
              <div className="relative z-10 space-y-8">
                <span className="text-amber-500/40 text-4xl font-serif opacity-50 block">"</span>
                <div className="text-xl md:text-2xl font-serif italic leading-loose text-slate-200 whitespace-pre-wrap">
                  {poem}
                </div>
                <span className="text-amber-500/40 text-4xl font-serif opacity-50 block text-right">"</span>
                <div className="pt-8 border-t border-white/5 inline-block">
                  <p className="text-amber-200/60 font-light tracking-[0.4em] uppercase text-xs">致 {name}</p>
                </div>
              </div>
            </div>

            <div className="flex gap-4 justify-center">
              <button 
                onClick={() => setStage('journey')}
                className="px-8 py-3 rounded-full text-xs tracking-widest border border-white/10 hover:border-white/30 transition-all"
              >
                返回
              </button>
              <button 
                onClick={() => setStage('finale')}
                className="px-8 py-3 rounded-full text-xs tracking-widest bg-amber-500/90 text-black font-semibold hover:bg-amber-400 transition-all shadow-lg shadow-amber-500/20"
              >
                最后的惊喜
              </button>
            </div>
          </div>
        )}

        {stage === 'finale' && (
          <div className="text-center fade-in space-y-16 max-w-3xl">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-6xl font-serif tracking-tight">我想对你说...</h2>
              <div className="h-px w-24 bg-amber-500/30 mx-auto" />
            </div>
            
            <div className="space-y-8 text-xl md:text-2xl font-light text-slate-300 leading-relaxed italic">
              <p>这个应用是我为你一行一行敲出来的。</p>
              <p>每一个闪烁的星点，都代表一个我想你的瞬间。</p>
              <p>在这个快节奏的时代，我希望能为你创造一个慢下来的空间。</p>
              <p className="text-amber-100 font-serif text-3xl md:text-4xl not-italic mt-12">
                "万物皆有时，唯爱你是恒量。"
              </p>
            </div>

            <div className="pt-20">
               <div className="inline-block relative">
                 <div className="absolute -inset-8 bg-amber-500/10 blur-2xl rounded-full animate-pulse" />
                 <p className="relative text-amber-500 text-sm tracking-[0.5em] font-medium animate-bounce uppercase">
                   我一直在你身边
                 </p>
               </div>
            </div>

            <button 
              onClick={() => setStage('entry')}
              className="mt-12 text-slate-500 hover:text-amber-200 transition-colors text-xs tracking-[0.3em] uppercase"
            >
              重新开启故事
            </button>
          </div>
        )}
      </main>

      <div className="fixed bottom-8 left-8 z-30 opacity-40 hover:opacity-100 transition-opacity flex items-center gap-3 pointer-events-none">
        <div className="w-8 h-[2px] bg-amber-500/50 relative overflow-hidden">
          <div className="absolute inset-0 bg-amber-400 w-1/2 animate-[shimmer_2s_infinite]" />
        </div>
        <span className="text-[10px] uppercase tracking-widest text-slate-500">Silence is Poetic</span>
      </div>

      <style>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(200%); }
        }
      `}</style>
    </div>
  );
};

export default App;
