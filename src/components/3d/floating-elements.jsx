"use client"

import { Canvas } from "@react-three/fiber"
import { Float, Sphere, Box, Torus } from "@react-three/drei"
import { useRef } from "react"

function FloatingShape({ position, color, shape }) {
  const meshRef = useRef(null)

  const ShapeComponent = {
    sphere: () => <Sphere args={[0.5, 32, 32]} />,
    box: () => <Box args={[0.8, 0.8, 0.8]} />,
    torus: () => <Torus args={[0.6, 0.2, 16, 32]} />,
  }[shape]

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={meshRef} position={position}>
        <ShapeComponent />
        <meshStandardMaterial color={color} transparent opacity={0.6} />
      </mesh>
    </Float>
  )
}

export function FloatingElements() {
  return (
    <div className="fixed inset-0 pointer-events-none z-0">
      <Canvas camera={{ position: [0, 0, 10], fov: 60 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />

        <FloatingShape position={[-8, 4, -5]} color="#8b5cf6" shape="sphere" />
        <FloatingShape position={[8, -2, -3]} color="#06b6d4" shape="box" />
        <FloatingShape position={[-6, -4, -4]} color="#f59e0b" shape="torus" />
        <FloatingShape position={[6, 6, -6]} color="#10b981" shape="sphere" />
        <FloatingShape position={[0, -6, -5]} color="#f97316" shape="box" />
      </Canvas>
    </div>
  )
}
