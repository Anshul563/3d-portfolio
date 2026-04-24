"use client";
import { MeshTransmissionMaterial, Float, Torus, Sphere } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export default function HeroSphere() {
  const meshRef = useRef<THREE.Mesh>(null!);
  const ringRef = useRef<THREE.Mesh>(null!);
  const wireRef = useRef<THREE.Mesh>(null!);

  const time = useRef(0);

  useFrame((state, delta) => {
    time.current += delta;
    const t = time.current;
    meshRef.current.rotation.y = t * 0.2;
    meshRef.current.rotation.z = t * 0.1;
    
    ringRef.current.rotation.x = t * 0.5;
    ringRef.current.rotation.y = t * 0.3;
    
    wireRef.current.rotation.y = -t * 0.15;
    wireRef.current.rotation.x = t * 0.1;
  });


  return (
    <group>
      {/* Core Transmission Sphere */}
      <mesh ref={meshRef}>
        <sphereGeometry args={[1.2, 64, 64]} />
        <MeshTransmissionMaterial
          backside
          samples={16}
          thickness={1}
          chromaticAberration={0.5}
          anisotropy={0.3}
          distortion={0.5}
          distortionScale={0.5}
          temporalDistortion={0.1}
          color="#00f2ff"
          roughness={0.1}
          transmission={1}
        />
      </mesh>

      {/* Wireframe Shell */}
      <Sphere ref={wireRef} args={[1.25, 32, 32]}>
        <meshStandardMaterial 
          color="#00f2ff" 
          wireframe 
          transparent 
          opacity={0.1} 
          emissive="#00f2ff" 
          emissiveIntensity={0.5} 
        />
      </Sphere>

      {/* Orbiting Ring */}
      <Torus ref={ringRef} args={[2.5, 0.015, 16, 100]} rotation={[Math.PI / 2, 0, 0]}>
        <meshStandardMaterial color="#00f2ff" emissive="#00f2ff" emissiveIntensity={5} />
      </Torus>
    </group>
  );
}
