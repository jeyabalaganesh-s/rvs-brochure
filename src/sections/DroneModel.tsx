import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF } from "@react-three/drei";

import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

function Drone() {
  const { scene } = useGLTF("/drone.glb");

  const droneRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!droneRef.current) return;

    const mouseX = state.mouse.x;
    const mouseY = state.mouse.y;

    // Smooth follow
    droneRef.current.rotation.y +=
      (mouseX * 0.8 - droneRef.current.rotation.y) * 0.05;

    droneRef.current.rotation.x +=
      (-mouseY * 0.3 - droneRef.current.rotation.x) * 0.05;

    // Floating effect
    droneRef.current.position.y =
      Math.sin(state.clock.elapsedTime * 1.5) * 0.1;
  });

  return (
    <primitive
      ref={droneRef}
      object={scene}
      scale={5}
position={[1, -0.8, 0]}    />
  );
}

export default function DroneModel() {
  return (
    <Canvas camera={{ position: [0, 0, 5], fov: 35 }}>
      <ambientLight intensity={2} />

      <directionalLight
        position={[5, 5, 5]}
        intensity={3}
      />

      <Drone />

      <OrbitControls
        autoRotate
        autoRotateSpeed={1}
        enableZoom={false}
      />
    </Canvas>
  );
}