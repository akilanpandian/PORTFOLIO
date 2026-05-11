import React, { useRef, useMemo } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float, Points, PointMaterial } from '@react-three/drei';
import * as THREE from 'three';

function ParticleNetwork() {
  const points = useRef();
  const { mouse, viewport } = useThree();
  
  const count = 3000; 
  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 30;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 30;
    }
    return pos;
  }, []);

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    points.current.rotation.y = time * 0.06;
    points.current.rotation.x = time * 0.03;
    
    const x = (mouse.x * viewport.width) / 8;
    const y = (mouse.y * viewport.height) / 8;
    points.current.position.lerp(new THREE.Vector3(x, y, 0), 0.1);
  });

  return (
    <Points ref={points} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        color="#60a5fa"
        size={0.06}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        opacity={0.6}
      />
    </Points>
  );
}

function FloatingShapes() {
  return (
    <>
      <Float speed={4} rotationIntensity={2} floatIntensity={2}>
        <mesh position={[8, 5, -5]}>
          <octahedronGeometry args={[2, 0]} />
          <meshStandardMaterial color="#3b82f6" wireframe transparent opacity={0.3} />
        </mesh>
      </Float>
      <Float speed={3} rotationIntensity={2} floatIntensity={4}>
        <mesh position={[-10, -6, -8]}>
          <torusGeometry args={[1.5, 0.4, 16, 100]} />
          <meshStandardMaterial color="#1d4ed8" wireframe transparent opacity={0.2} />
        </mesh>
      </Float>
      <Float speed={5} rotationIntensity={3} floatIntensity={3}>
        <mesh position={[2, -10, -12]}>
          <dodecahedronGeometry args={[2.5, 0]} />
          <meshStandardMaterial color="#7c3aed" wireframe transparent opacity={0.2} />
        </mesh>
      </Float>
    </>
  );
}

export default function Background3D() {
  return (
    <div className="fixed inset-0 -z-10 bg-[#020617] overflow-hidden">
      {/* 1. Heavy Design Overlays */}
      {/* Blueprint Grid */}
      <div className="absolute inset-0 opacity-[0.1] pointer-events-none" 
           style={{ backgroundImage: `linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)`, backgroundSize: '100px 100px' }} />
      
      {/* Small Dot Grid */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none" 
           style={{ backgroundImage: `radial-gradient(#ffffff 1px, transparent 1px)`, backgroundSize: '25px 25px' }} />
      
      {/* Diagonal Lines */}
      <div className="absolute inset-0 opacity-[0.02] pointer-events-none"
           style={{ backgroundImage: `repeating-linear-gradient(45deg, #ffffff, #ffffff 1px, transparent 1px, transparent 10px)` }} />

      {/* 2. Vibrant Gradient Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[50%] h-[50%] rounded-full bg-blue-600/40 blur-[150px] animate-pulse" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[60%] h-[60%] rounded-full bg-indigo-600/30 blur-[180px] animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-[30%] right-[15%] w-[40%] h-[40%] rounded-full bg-purple-600/20 blur-[120px] animate-pulse" style={{ animationDelay: '4s' }} />
        <div className="absolute bottom-[30%] left-[10%] w-[35%] h-[35%] rounded-full bg-blue-400/15 blur-[130px] animate-pulse" style={{ animationDelay: '1s' }} />
      </div>

      {/* 3. Scanning Line Effect */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-blue-500/50 to-transparent absolute animate-[scan_8s_linear_infinite]" />
      </div>

      {/* 4. 3D Canvas */}
      <Canvas camera={{ position: [0, 0, 20], fov: 60 }}>
        <ambientLight intensity={1.5} />
        <pointLight position={[30, 30, 30]} intensity={3} />
        <pointLight position={[-30, -30, 15]} intensity={2} color="#3b82f6" />
        <ParticleNetwork />
        <FloatingShapes />
      </Canvas>
      
      {/* 5. Vignette & Grain */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_0%,rgba(2,6,23,0.7)_100%)] pointer-events-none" />
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay"
           style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />

      {/* 6. Background Accents */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-blue-900/5 to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-1/2 h-full bg-gradient-to-r from-indigo-900/5 to-transparent pointer-events-none" />

      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scan {
          0% { top: -10%; }
          100% { top: 110%; }
        }
      `}} />
    </div>
  );
}
