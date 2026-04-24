"use client";
import { useMemo } from "react";
import * as THREE from "three";

export default function TechLines({ count = 30 }) {
  const geometry = useMemo(() => {
    const points = [];
    for (let i = 0; i < count; i++) {
      const x = (Math.random() - 0.5) * 15;
      const z = (Math.random() - 0.5) * 15;
      const height = Math.random() * 8;
      
      // Start point
      points.push(new THREE.Vector3(x, -5, z));
      // End point (vertical line)
      points.push(new THREE.Vector3(x, height, z));
      
      // Horizontal segment
      points.push(new THREE.Vector3(x, height, z));
      points.push(new THREE.Vector3(x + (Math.random() - 0.5) * 3, height, z + (Math.random() - 0.5) * 3));
    }
    return new THREE.BufferGeometry().setFromPoints(points);
  }, [count]);

  return (
    <lineSegments geometry={geometry}>
      <lineBasicMaterial color="#00f2ff" transparent opacity={0.15} />
    </lineSegments>
  );
}

