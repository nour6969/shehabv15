'use client';

import { useEffect, useState } from 'react';
import { motion } from 'motion/react';

export default function CoordinateTracker() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);
    };

    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', updateMousePosition);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[100] overflow-hidden hidden md:block">
      {/* Horizontal Line */}
      <motion.div
        className="absolute left-0 right-0 h-[1px] bg-white/[0.15]"
        animate={{ top: mousePosition.y }}
        transition={{ type: 'tween', ease: 'linear', duration: 0 }}
      />
      {/* Vertical Line */}
      <motion.div
        className="absolute top-0 bottom-0 w-[1px] bg-white/[0.15]"
        animate={{ left: mousePosition.x }}
        transition={{ type: 'tween', ease: 'linear', duration: 0 }}
      />
      
      {/* Crosshair Center */}
      <motion.div
        className="absolute w-4 h-4 border border-white/50"
        style={{
          transform: 'translate(-50%, -50%)'
        }}
        animate={{
          left: mousePosition.x,
          top: mousePosition.y
        }}
        transition={{ type: 'tween', ease: 'linear', duration: 0 }}
      />
      
      {/* Floating Tag */}
      <motion.div
        className="absolute mt-4 ml-4 px-2 py-1 bg-[#1e293b]/80 backdrop-blur-sm border border-[#1e293b] text-orange-400 font-mono text-[10px] uppercase tracking-wider rounded-sm shadow-xl"
        animate={{
          left: mousePosition.x,
          top: mousePosition.y
        }}
        transition={{ type: 'tween', ease: 'linear', duration: 0 }}
      >
        ({mousePosition.x}, {mousePosition.y})
      </motion.div>
    </div>
  );
}