'use client';

import { motion } from 'motion/react';

// We'll simulate LaTeX visually using monospace and italicized sections if we don't want a full overhead.
// Or we can just style it to look like LaTeX without a library.
// For styling LaTeX, let's just make it look mathematically formatted: "f(x) = \lim_{x \to \text{Hero}}"

export default function FormulaBar({ activeSection }: { activeSection: 'hero' | 'about' | 'resources' }) {
  
  const equationText = () => {
    switch(activeSection) {
      case 'hero':
        return `f(x) = \\lim_{x \\to The Origin}`;
      case 'about':
        return `f(x) = \\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}`;
      case 'resources':
        return `f(x) = \\sum_{i=1}^{n} \\vec{v}_i`;
      default:
        return `f(x) = \\lim_{x \\to \\infty}`;
    }
  }

  return (
    <motion.div
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
      className="fixed top-4 md:top-6 left-1/2 -translate-x-1/2 z-[60] px-4 md:px-6 py-2 md:py-3 bg-[#0b0f19]/40 backdrop-blur-md border border-[#1e293b] rounded-full shadow-lg max-w-[95vw] overflow-x-auto whitespace-nowrap scrollbar-hide"
    >
      <div className="font-mono text-[10px] sm:text-xs md:text-sm tracking-widest text-[#22c55e] flex items-center space-x-2">
        <span className="text-gray-400">{'/*'}</span>
        <motion.span 
          key={activeSection}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-orange-400 font-bold"
        >
          {equationText()}
        </motion.span>
        <span className="text-gray-400">{'*/'}</span>
      </div>
    </motion.div>
  );
}