'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { Grid, OrthographicCamera } from '@react-three/drei';
import { useEffect, useState } from 'react';

function SceneGrid() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useFrame((state) => {
    // Pan camera across X and Z axes based on scroll
    // The camera is looking isometric (e.g. from 10, 10, 10 to 0,0,0)
    const panFactor = scrollY * 0.01;
    
    // We update the camera position
    state.camera.position.x = 10 + panFactor;
    state.camera.position.z = 10 + panFactor;
    
    // Keep looking at a shifted target
    const targetX = panFactor;
    const targetZ = panFactor;
    state.camera.lookAt(targetX, 0, targetZ);
  });

  return (
    <>
      <ambientLight intensity={0.5} />
      <directionalLight position={[10, 10, 5]} intensity={1} color="#ffffff" />
      <directionalLight position={[-10, 10, -5]} intensity={0.5} color="#3b82f6" />
      
      {/* Grid Helper covering infinite space, colored as Cartesian grid lines */}
      <Grid 
        position={[0, -2, 0]} 
        args={[100, 100]} 
        cellSize={1} 
        cellThickness={0.5} 
        cellColor="#1e293b" 
        sectionSize={5} 
        sectionThickness={1} 
        sectionColor="#3b82f6" 
        fadeDistance={50} 
        fadeStrength={1}
      />
      
      {/* Three main axes */}
      {/* X Axis Red */}
      <mesh position={[25, -2, 0]}>
        <boxGeometry args={[50, 0.1, 0.1]} />
        <meshBasicMaterial color="#ef4444" />
      </mesh>
      {/* Y Axis Green */}
      <mesh position={[0, 23, 0]}>
        <boxGeometry args={[0.1, 50, 0.1]} />
        <meshBasicMaterial color="#22c55e" />
      </mesh>
      {/* Z Axis Blue */}
      <mesh position={[0, -2, 25]}>
        <boxGeometry args={[0.1, 0.1, 50]} />
        <meshBasicMaterial color="#3b82f6" />
      </mesh>
    </>
  );
}

export default function CartesianSpace() {
  return (
    <div className="fixed inset-0 z-[-1] overflow-hidden bg-[#0b0f19] pointer-events-none">
      <Canvas>
        <OrthographicCamera makeDefault position={[10, 10, 10]} zoom={20} near={-100} far={100} />
        <SceneGrid />
      </Canvas>
    </div>
  );
}