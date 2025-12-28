
import React, { useRef, useEffect, useState } from 'react';

const FirstEncounter: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isCleared, setIsCleared] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      ctx.fillStyle = '#1a1a1a';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      // Create frost effect
      ctx.globalCompositeOperation = 'source-over';
      ctx.fillStyle = 'rgba(20, 20, 20, 0.95)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Add some "texture" to the frost
      for(let i = 0; i < 1000; i++) {
        ctx.fillStyle = `rgba(255, 255, 255, ${Math.random() * 0.05})`;
        ctx.beginPath();
        ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, Math.random() * 2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    resize();
    window.addEventListener('resize', resize);

    const scrub = (x: number, y: number) => {
      ctx.globalCompositeOperation = 'destination-out';
      const gradient = ctx.createRadialGradient(x, y, 0, x, y, 60);
      gradient.addColorStop(0, 'rgba(0,0,0,1)');
      gradient.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(x, y, 60, 0, Math.PI * 2);
      ctx.fill();
    };

    const handleMove = (e: MouseEvent | TouchEvent) => {
      const x = 'touches' in e ? e.touches[0].clientX : e.clientX;
      const y = 'touches' in e ? e.touches[0].clientY : e.clientY;
      scrub(x, y);
    };

    canvas.addEventListener('mousemove', handleMove);
    canvas.addEventListener('touchmove', handleMove);

    return () => {
      window.removeEventListener('resize', resize);
      canvas.removeEventListener('mousemove', handleMove);
      canvas.removeEventListener('touchmove', handleMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center fade-in">
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-10">
        <h2 className="text-4xl font-serif text-amber-200 mb-6 italic">那一刻，世界开始有了颜色</h2>
        <p className="text-slate-400 max-w-md leading-loose">
          像是在迷雾中穿行了许久，直到遇见你，<br/>
          所有的模糊都变得清晰。
        </p>
      </div>
      <canvas ref={canvasRef} className="absolute inset-0 cursor-crosshair" />
      <button 
        onClick={onBack}
        className="absolute bottom-12 px-8 py-3 rounded-full border border-white/20 text-xs tracking-widest hover:bg-white/5 transition-all z-[60]"
      >
        收起记忆
      </button>
      <div className="absolute top-12 text-amber-500/40 text-xs tracking-[0.4em] uppercase">轻轻擦拭 拨开迷雾</div>
    </div>
  );
};

export default FirstEncounter;
