"use client";
import { Canvas, useFrame } from "@react-three/fiber";
import { Float, Environment } from "@react-three/drei";
import { useLenis } from "lenis/react";
import { EffectComposer, Bloom, Noise, Vignette, ChromaticAberration } from "@react-three/postprocessing";
import HeroSphere from "./HeroSphere";
import Particles from "./Particles";
import TechLines from "./TechLines";
import { useRef, useState } from "react";
import * as THREE from "three";

function SceneContent() {
  const scrollOffset = useRef(0);
  const group = useRef<THREE.Group>(null!);

  useLenis(({ progress }) => {
    scrollOffset.current = progress;
  });

  useFrame((state) => {
    const offset = scrollOffset.current;
    // Animate camera and objects based on scroll progress (0 to 1)
    state.camera.position.z = 5 + offset * 10;
    state.camera.rotation.y = offset * Math.PI * 0.5;
    
    group.current.position.y = -offset * 5;
  });


  return (
    <group ref={group}>
      <Particles count={3000} />
      <TechLines count={30} />
      
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={0.5}>
        <HeroSphere />
      </Float>

      {/* Grid for spatial reference */}
      <gridHelper args={[100, 50, "#00f2ff", "#002222"]} position={[0, -5, 0]} />
      
      {/* Post Processing */}
      <EffectComposer enableNormalPass={false}>
        <Bloom 
          intensity={1.5} 
          luminanceThreshold={0.2} 
          luminanceSmoothing={0.9} 
          mipmapBlur 
        />
        <Noise opacity={0.05} />
        <Vignette eskil={false} offset={0.1} darkness={1.1} />
        <ChromaticAberration 
          offset={new THREE.Vector2(0.002, 0.002)} 
          radialModulation={false} 
          modulationOffset={0} 
        />
      </EffectComposer>
    </group>
  );
}

export default function Scene() {
  return (
    <div className="fixed inset-0 -z-10 bg-black">
      <Canvas 
        camera={{ position: [0, 0, 5], fov: 50 }}
        gl={{ antialias: false, stencil: false, depth: true, powerPreference: "high-performance" }}
        dpr={[1, 1.5]}
      >
        <color attach="background" args={["#000000"]} />
        <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1.5} />
        <pointLight position={[-10, -10, -10]} intensity={1.5} color="#00f2ff" />
        
        <SceneContent />

        <Environment preset="city" />
      </Canvas>
    </div>
  );
}

