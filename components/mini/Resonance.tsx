
import React, { useEffect, useRef, useState } from 'react';

const Resonance: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrame: number;
    let time = 0;

    const render = () => {
      time += 0.02;
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      const midY = canvas.height / 2;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Calculate resonance based on mouse proximity to center
      const centerX = canvas.width / 2;
      const dist = Math.abs(mousePos.x * canvas.width - centerX) / (canvas.width / 2);
      const resonance = Math.max(0, 1 - dist);

      // Draw two waves
      const drawWave = (offset: number, color: string, freq: number, amp: number) => {
        ctx.beginPath();
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.moveTo(0, midY);

        for (let x = 0; x < canvas.width; x++) {
          const shift = resonance * 0.5; // Convergence effect
          const y = midY + Math.sin(x * freq + time + offset * (1 - resonance)) * amp;
          ctx.lineTo(x, y);
        }
        ctx.stroke();
      };

      ctx.globalAlpha = 0.5;
      drawWave(0, '#d4af37', 0.01, 50 * (1 - resonance * 0.5));
      drawWave(Math.PI, '#f8fafc', 0.012, 40 * (1 - resonance * 0.5));
      
      if (resonance > 0.8) {
        ctx.globalAlpha = resonance;
        drawWave(0, '#fbbf24', 0.008, 20);
        ctx.shadowBlur = 20;
        ctx.shadowColor = '#fbbf24';
      }

      animationFrame = requestAnimationFrame(render);
    };

    render();
    const handleMove = (e: MouseEvent) => {
      setMousePos({ x: e.clientX / window.innerWidth, y: e.clientY / window.innerHeight });
    };
    window.addEventListener('mousemove', handleMove);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('mousemove', handleMove);
    };
  }, [mousePos]);

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center fade-in">
      <canvas ref={canvasRef} className="absolute inset-0" />
      <div className="relative z-10 text-center pointer-events-none">
        <h2 className="text-4xl font-serif text-amber-200 mb-4 italic">灵魂的共振</h2>
        <p className="text-slate-400 text-sm tracking-widest uppercase">移动光标寻找那条完美的频率</p>
      </div>
      <button 
        onClick={onBack}
        className="absolute bottom-12 px-8 py-3 rounded-full border border-white/20 text-xs tracking-widest hover:bg-white/5 transition-all z-[60]"
      >
        心领神会
      </button>
    </div>
  );
};

export default Resonance;
