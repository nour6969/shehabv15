'use client';

import { motion } from 'motion/react';
import { useState } from 'react';
import Image from 'next/image';

const matrixData = [
  { id: '1,1', content: 'Educator Portrait', type: 'image' },
  { id: '1,2', content: 'Logic & Precision', type: 'text', text: 'Rigorous methodologies designed to transform complex theorems into intuitive axioms.' },
  { id: '2,1', content: 'Thanaweya Amma Focus', type: 'text', text: 'Targeted exam strategies, prioritizing past paper patterns and critical thinking.' },
  { id: '2,2', content: 'Model Solves', type: 'text', text: 'Data-driven metrics. Over 10,000 equations solved. Peak efficiency.' }
];

export default function MatrixArray() {
  const [hoveredRow, setHoveredRow] = useState<number | null>(null);
  const [hoveredCol, setHoveredCol] = useState<number | null>(null);

  const handleHover = (row: number, col: number) => {
    setHoveredRow(row);
    setHoveredCol(col);
  };

  const handleLeave = () => {
    setHoveredRow(null);
    setHoveredCol(null);
  };

  return (
    <div className="relative flex items-center justify-center max-w-5xl mx-auto w-full px-2">
      {/* Huge Glowing Left Bracket */}
      <span className="text-[6rem] sm:text-[10rem] md:text-[15rem] leading-none font-sans font-light text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.8)] select-none">
        [
      </span>

      {/* 2x2 Grid */}
      <div className="grid grid-cols-2 grid-rows-2 gap-[2px] mx-2 sm:mx-8 bg-[#1e293b] p-[2px] border border-[#1e293b]/50 shadow-2xl relative w-full aspect-square md:aspect-auto md:h-[600px]">
        {matrixData.map((item, index) => {
          const row = Math.floor(index / 2);
          const col = index % 2;
          const isHighlighted = hoveredRow === row || hoveredCol === col;

          return (
            <div
              key={item.id}
              onMouseEnter={() => handleHover(row, col)}
              onMouseLeave={handleLeave}
              className={`relative bg-[#0b0f19]/80 backdrop-blur-xl flex flex-col items-center justify-center p-2 sm:p-4 md:p-8 transition-colors duration-500 ease-out overflow-hidden md:cursor-none group`}
            >
              <div 
                className={`absolute inset-0 bg-orange-500/10 transition-opacity duration-500 pointer-events-none md:opacity-0 ${isHighlighted ? 'md:opacity-100' : ''} group-active:opacity-100`} 
              />
              
              <div className="relative z-10 flex flex-col items-center text-center">
                <span className="text-orange-400 font-mono text-[10px] sm:text-xs md:text-sm mb-2 md:mb-4 tracking-widest uppercase">
                  A_{`{${item.id}}`}
                </span>
                
                {item.type === 'image' ? (
  <div className="w-16 h-16 sm:w-24 sm:h-24 md:w-40 md:h-40 relative rounded-full overflow-hidden border border-[#22c55e] mb-2 md:mb-4 shrink-0">
    <Image 
      src="/profile.jpg" 
      alt="Eng. Shehab Elebady" 
      fill 
      className="object-cover"
      sizes="(max-width: 640px) 4rem, (max-width: 768px) 6rem, 10rem"
    />
  </div>
) : (
  <>
    <h3 className="text-xs sm:text-sm md:text-xl font-bold font-sans text-white mb-1 md:mb-2">{item.content}</h3>
    <p className="text-gray-400 font-mono text-[9px] sm:text-[10px] md:text-sm leading-tight md:leading-relaxed overflow-hidden text-ellipsis line-clamp-3 md:line-clamp-none">{item.text}</p>
  </>
)}
              </div>
            </div>
          );
        })}
      </div>

      {/* Huge Glowing Right Bracket */}
      <span className="text-[6rem] sm:text-[10rem] md:text-[15rem] leading-none font-sans font-light text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.8)] select-none">
        ]
      </span>
    </div>
  );
}