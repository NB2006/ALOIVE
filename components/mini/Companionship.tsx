
import React, { useEffect, useRef } from 'react';

const Companionship: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let particles: { x: number, y: number, size: number, life: number, color: string }[] = [];
    let animationFrame: number;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const render = () => {
      ctx.fillStyle = 'rgba(5, 5, 5, 0.1)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particles = particles.filter(p => p.life > 0);
      particles.forEach(p => {
        p.life -= 0.01;
        p.size *= 0.99;
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.life;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      });

      animationFrame = requestAnimationFrame(render);
    };
    render();

    const handleMove = (e: MouseEvent) => {
      for (let i = 0; i < 2; i++) {
        particles.push({
          x: e.clientX + (Math.random() - 0.5) * 10,
          y: e.clientY + (Math.random() - 0.5) * 10,
          size: Math.random() * 4 + 2,
          life: 1.0,
          color: Math.random() > 0.5 ? '#d4af37' : '#ffffff'
        });
      }
    };
    window.addEventListener('mousemove', handleMove);

    return () => {
      cancelAnimationFrame(animationFrame);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMove);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center fade-in">
      <canvas ref={canvasRef} className="absolute inset-0" />
      <div className="relative z-10 text-center pointer-events-none select-none">
        <h2 className="text-4xl font-serif text-amber-200 mb-4 italic">无声的相随</h2>
        <p className="text-slate-400 text-sm tracking-widest uppercase">指尖划过之处 尽是温柔的足迹</p>
      </div>
      <button 
        onClick={onBack}
        className="absolute bottom-12 px-8 py-3 rounded-full border border-white/20 text-xs tracking-widest hover:bg-white/5 transition-all z-[60]"
      >
        长久相伴
      </button>
    </div>
  );
};

export default Companionship;
