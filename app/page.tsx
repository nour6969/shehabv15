'use client';

import { useEffect, useState } from 'react';
import CartesianSpace from '@/components/CartesianSpace';
import CoordinateTracker from '@/components/CoordinateTracker';
import FormulaBar from '@/components/FormulaBar';
import MatrixArray from '@/components/MatrixArray';
import VectorField from '@/components/VectorField';
import { motion } from 'motion/react';

export default function Home() {
  const [activeSection, setActiveSection] = useState<'hero' | 'about' | 'resources'>('hero');

  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const vh = window.innerHeight;
      
      if (scrollY < vh * 0.5) {
        setActiveSection('hero');
      } else if (scrollY >= vh * 0.5 && scrollY < vh * 1.5) {
        setActiveSection('about');
      } else {
        setActiveSection('resources');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <main className="relative min-h-[300vh] flex flex-col md:cursor-none">
      <CoordinateTracker />
      <FormulaBar activeSection={activeSection} />
      <CartesianSpace />
      
      {/* A. Hero Section ("The Origin Point") */}
      <section id="hero" className="h-[100vh] relative flex items-center justify-center pointer-events-none px-4">
        <div className="absolute inset-0 flex flex-col items-center justify-center perspective-[1000px] z-10 w-full overflow-hidden">
          <motion.div
            initial={{ opacity: 0, rotateX: 60, rotateZ: -45, z: 1000, y: -500 }}
            animate={{ opacity: 1, rotateX: 60, rotateZ: -45, z: 0, y: 0 }}
            transition={{ type: 'spring', mass: 5, stiffness: 100, damping: 20, delay: 0.5 }}
            className="text-center transform-style-flat w-full max-w-5xl"
            style={{ 
              transformStyle: 'preserve-3d', 
              boxShadow: '0 0 0 transparent' 
            }}
          >
            <h1 className="text-4xl sm:text-6xl md:text-8xl lg:text-9xl font-sans font-bold text-white tracking-tight uppercase leading-[0.9] drop-shadow-2xl">
              Eng. Shehab <span className="text-transparent bg-clip-text bg-gradient-to-br from-orange-400 to-red-600 block mt-1 sm:mt-2">Elebady</span>
            </h1>
            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5, duration: 1 }}
              className="mt-6 sm:mt-8 text-lg sm:text-2xl font-mono text-[#3b82f6] tracking-widest uppercase bg-[#0b0f19]/50 backdrop-blur-sm inline-block px-4 py-2 border border-[#3b82f6]/30 shadow-[0_0_15px_rgba(59,130,246,0.3)]"
            >
              The Math Star
            </motion.p>
          </motion.div>
        </div>
      </section>
      
      {/* B. About Section ("Matrix Array") */}
      <section id="about" className="h-[100vh] flex items-center justify-center pointer-events-auto z-10 p-4 md:p-10">
        <MatrixArray />
      </section>

      {/* C. Resource Hub ("Vector Field") */}
      <section id="resources" className="h-[100vh] flex items-center justify-center pointer-events-auto z-10 p-4 md:p-10">
        <VectorField />
      </section>
    </main>
  );
}