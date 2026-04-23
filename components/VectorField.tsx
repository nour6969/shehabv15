'use client';

import { motion } from 'motion/react';
import { useState } from 'react';
import { ArrowUpRight, MessageCircle, Play } from 'lucide-react';
import Link from 'next/link';
import { useIsMobile } from '@/hooks/use-mobile';

const vectors = [
  {
    id: 'u',
    title: 'Personal Guidance',
    link: 'https://wa.me/201201212002',
    icon: MessageCircle,
    angle: -45, // visual angle (CSS rotation goes clockwise, so -45 is up-right)
    mobileAngle: -90, // straight up on mobile
    math: '\\vec{u} = \\langle 1, 1 \\rangle',
    color: '#22c55e'
  },
  {
    id: 'v',
    title: 'Q&A Community',
    link: 'https://chat.whatsapp.com/EqW5kZnqCIG4i9viyVeMsb',
    icon: ArrowUpRight,
    angle: 0, // right
    mobileAngle: 30, // slight down right
    math: '\\vec{v} = \\langle 1, 0 \\rangle',
    color: '#3b82f6'
  },
  {
    id: 'w',
    title: 'Video Archives',
    link: 'https://www.youtube.com/@engshehabelebady1',
    icon: Play,
    angle: 45, // down-right
    mobileAngle: 150, // slight down left
    math: '\\vec{w} = \\langle 1, -1 \\rangle',
    color: '#ef4444'
  }
];

export default function VectorField() {
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);
  const isMobile = useIsMobile();

  return (
    <div className="relative w-full max-w-4xl mx-auto h-[600px] flex items-center justify-center">
      {/* Central Origin Node */}
      <div className="absolute w-6 h-6 bg-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,1)] z-20">
        <div className="w-2 h-2 bg-black rounded-full" />
      </div>

      {/* Origin Label */}
      <div className="absolute top-[52%] right-[52%] font-mono text-gray-400 text-xs md:text-sm">
        O(0,0)
      </div>

      {vectors.map((vector) => {
        const isHovered = hoveredNode === vector.id;
        
        let length = isHovered ? 350 : 200; // Desktop default
        if (isMobile) {
          length = isHovered ? 130 : 100; // Mobile scaled
        }

        const angle = isMobile ? vector.mobileAngle : vector.angle;
        const Icon = vector.icon;

        return (
          <div
            key={vector.id}
            className="absolute top-1/2 left-1/2 origin-left z-10"
            style={{ transform: `rotate(${angle}deg)` }}
          >
            {/* Vector Line */}
            <motion.div
              animate={{ width: length }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="relative h-[2px] bg-gradient-to-r from-transparent via-white/50 to-white flex items-center"
              style={{
                boxShadow: (isHovered || isMobile) ? `0 0 15px ${vector.color}` : 'none',
                backgroundColor: (isHovered || isMobile) ? vector.color : 'white'
              }}
            >
              {/* Arrow Head */}
              <div 
                className="absolute right-0 w-0 h-0 border-y-[3px] md:border-y-4 border-y-transparent border-l-[6px] md:border-l-[8px] transform translate-x-1/2" 
                style={{ borderLeftColor: (isHovered || isMobile) ? vector.color : 'white' }}
              />
            </motion.div>

            {/* Interactive Node Wrapper - counter-rotate to keep content upright */}
            <motion.div
              animate={{ x: length }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2"
              onMouseEnter={() => setHoveredNode(vector.id)}
              onMouseLeave={() => setHoveredNode(null)}
            >
              <Link href={vector.link} target="_blank" rel="noopener noreferrer" className="block md:cursor-none">
                <div 
                  className="w-10 h-10 md:w-12 md:h-12 bg-[#1e293b] rounded-full border-2 flex items-center justify-center relative group shadow-lg"
                  style={{ 
                    borderColor: vector.color,
                    transform: `rotate(${-angle}deg)` // Counter-rotate
                  }}
                >
                  <Icon className="w-4 h-4 md:w-5 md:h-5 text-white transition-transform group-hover:scale-110 group-active:scale-95" />
                  
                  {/* Tooltip (Hover on Desktop, Persistent minimal text on Mobile) */}
                  <motion.div
                    initial={isMobile ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                    animate={isMobile ? { opacity: 1, scale: 1 } : { opacity: isHovered ? 1 : 0, scale: isHovered ? 1 : 0.8 }}
                    className={`absolute ${isMobile ? 'left-1/2 -translate-x-1/2 top-12 w-[120px] text-center p-2' : 'left-16 top-1/2 -translate-y-1/2 w-64 p-4'} bg-[#0b0f19]/90 backdrop-blur-md border rounded-xl shadow-2xl pointer-events-none`}
                    style={{ borderColor: vector.color }}
                  >
                    <h4 className={`font-sans font-bold text-white ${isMobile ? 'text-[10px] mb-0' : 'mb-1'}`}>{vector.title}</h4>
                    {!isMobile && (
                      <>
                        <p className="font-mono text-xs text-gray-400 break-all mb-2">{vector.link}</p>
                        <div className="pt-2 border-t border-white/10 font-mono text-sm text-orange-400">
                          {vector.math}
                        </div>
                      </>
                    )}
                  </motion.div>
                </div>
              </Link>
            </motion.div>
          </div>
        );
      })}
    </div>
  );
}