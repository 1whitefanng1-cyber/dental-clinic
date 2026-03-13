import React, { useRef, useMemo, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { 
  Float, 
  PerspectiveCamera, 
  Environment, 
  ContactShadows, 
  MeshDistortMaterial, 
  MeshWobbleMaterial,
  Sphere,
  PresentationControls,
  Text,
  Float as DreiFloat
} from '@react-three/drei';
import * as THREE from 'three';
import { motion } from 'motion/react';

function Rig() {
  const { camera, mouse } = useThree();
  const vec = new THREE.Vector3();
  return useFrame(() => {
    camera.position.lerp(vec.set(mouse.x * 2, mouse.y * 2, camera.position.z), 0.05);
    camera.lookAt(0, 0, 0);
  });
}

function LiquidSmile() {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHover] = useState(false);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = Math.sin(state.clock.getElapsedTime() * 0.3) * 0.2;
      meshRef.current.rotation.y += 0.005;
    }
  });

  return (
    <DreiFloat speed={2} rotationIntensity={1.5} floatIntensity={2}>
      <mesh 
        ref={meshRef} 
        onPointerOver={() => setHover(true)}
        onPointerOut={() => setHover(false)}
        castShadow
      >
        <sphereGeometry args={[1.5, 128, 128]} />
        <MeshDistortMaterial 
          color={hovered ? "#10b981" : "#ffffff"} 
          speed={3} 
          distort={0.4} 
          radius={1}
          roughness={0}
          metalness={0.9}
          envMapIntensity={2}
        />
      </mesh>
    </DreiFloat>
  );
}

function FloatingOrbs() {
  return (
    <>
      {[...Array(15)].map((_, i) => (
        <DreiFloat key={i} speed={Math.random() * 2} rotationIntensity={2} floatIntensity={2}>
          <mesh position={[Math.random() * 10 - 5, Math.random() * 10 - 5, Math.random() * 10 - 10]}>
            <sphereGeometry args={[0.1, 32, 32]} />
            <meshStandardMaterial color="#10b981" emissive="#10b981" emissiveIntensity={2} />
          </mesh>
        </DreiFloat>
      ))}
    </>
  );
}

export default function Hero3D() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none lg:pointer-events-auto">
      <Canvas shadows dpr={[1, 2]}>
        <PerspectiveCamera makeDefault position={[0, 0, 8]} fov={40} />
        <ambientLight intensity={0.5} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={2} castShadow />
        <pointLight position={[-10, -10, -10]} intensity={1} color="#00ff88" />
        
        <PresentationControls
          global
          snap
          rotation={[0, 0.3, 0]}
          polar={[-Math.PI / 3, Math.PI / 3]}
          azimuth={[-Math.PI / 1.4, Math.PI / 1.4]}
        >
          <LiquidSmile />
        </PresentationControls>
        
        <FloatingOrbs />
        <Rig />
        <Environment preset="night" />
        <ContactShadows position={[0, -3, 0]} opacity={0.4} scale={20} blur={2} far={4.5} />
      </Canvas>
    </div>
  );
}
