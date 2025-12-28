
import React, { useState } from 'react';

interface SecretMessageProps {
  label: string;
  hiddenText: string;
}

const SecretMessage: React.FC<SecretMessageProps> = ({ label, hiddenText }) => {
  const [revealed, setRevealed] = useState(false);

  return (
    <div 
      className="inline-block relative cursor-help group px-2"
      onClick={() => setRevealed(!revealed)}
    >
      <span className={`transition-all duration-700 ${revealed ? 'opacity-0 scale-90' : 'opacity-100'}`}>
        {label}
      </span>
      <span 
        className={`absolute inset-0 flex items-center justify-center text-amber-200 font-serif italic whitespace-nowrap transition-all duration-700 ${
          revealed ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-75 translate-y-2 pointer-events-none'
        }`}
      >
        {hiddenText}
      </span>
      <div className="absolute -bottom-1 left-0 w-0 h-px bg-amber-400 group-hover:w-full transition-all duration-500" />
    </div>
  );
};

export default SecretMessage;
