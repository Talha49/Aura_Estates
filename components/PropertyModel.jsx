import { useRef, useEffect } from 'react'
import * as THREE from 'three'

export default function PropertyModel({ propertyName }) {
  const meshRef = useRef()

  useEffect(() => {
    if (!meshRef.current) return

    // Simple animation for the model
    const animate = () => {
      if (meshRef.current) {
        meshRef.current.rotation.y += 0.001
      }
    }

    const id = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(id)
  }, [])

  // Create a simple house structure using basic geometries
  return (
    <group ref={meshRef} scale={1}>
      {/* Main Building - Base/Foundation */}
      <mesh position={[0, 0, 0]} castShadow receiveShadow>
        <boxGeometry args={[3, 3, 4]} />
        <meshPhongMaterial color="#d4c5b9" />
      </mesh>

      {/* Roof - Pyramid */}
      <mesh position={[0, 1.8, 0]} castShadow receiveShadow>
        <coneGeometry args={[2.2, 1.5, 4]} />
        <meshPhongMaterial color="#8b7355" />
      </mesh>

      {/* Front Door */}
      <mesh position={[0, -0.3, 2.1]} castShadow receiveShadow>
        <boxGeometry args={[0.8, 1.4, 0.1]} />
        <meshPhongMaterial color="#4a3728" />
      </mesh>

      {/* Door Handle */}
      <mesh position={[0.35, -0.15, 2.15]} castShadow>
        <cylinderGeometry args={[0.08, 0.08, 0.3, 16]} rotation={[0, 0, Math.PI / 2]} />
        <meshPhongMaterial color="#d4af37" />
      </mesh>

      {/* Left Window 1 */}
      <mesh position={[-1, 0.5, 2.1]} castShadow receiveShadow>
        <boxGeometry args={[0.6, 0.6, 0.08]} />
        <meshPhongMaterial color="#87ceeb" />
      </mesh>

      {/* Left Window 2 */}
      <mesh position={[-1, 0.5, -2.1]} castShadow receiveShadow>
        <boxGeometry args={[0.6, 0.6, 0.08]} />
        <meshPhongMaterial color="#87ceeb" />
      </mesh>

      {/* Right Window 1 */}
      <mesh position={[1, 0.5, 2.1]} castShadow receiveShadow>
        <boxGeometry args={[0.6, 0.6, 0.08]} />
        <meshPhongMaterial color="#87ceeb" />
      </mesh>

      {/* Right Window 2 */}
      <mesh position={[1, 0.5, -2.1]} castShadow receiveShadow>
        <boxGeometry args={[0.6, 0.6, 0.08]} />
        <meshPhongMaterial color="#87ceeb" />
      </mesh>

      {/* Back Wall Windows */}
      <mesh position={[-0.8, 0.5, -2.05]} castShadow receiveShadow>
        <boxGeometry args={[0.5, 0.5, 0.05]} />
        <meshPhongMaterial color="#87ceeb" />
      </mesh>

      <mesh position={[0.8, 0.5, -2.05]} castShadow receiveShadow>
        <boxGeometry args={[0.5, 0.5, 0.05]} />
        <meshPhongMaterial color="#87ceeb" />
      </mesh>

      {/* Chimney */}
      <mesh position={[1.2, 2.5, 0.5]} castShadow receiveShadow>
        <boxGeometry args={[0.3, 1.2, 0.3]} />
        <meshPhongMaterial color="#a0522d" />
      </mesh>

      {/* Chimney Top */}
      <mesh position={[1.2, 3.15, 0.5]} castShadow receiveShadow>
        <boxGeometry args={[0.35, 0.2, 0.35]} />
        <meshPhongMaterial color="#8b4513" />
      </mesh>

      {/* Porch/Entrance Platform */}
      <mesh position={[0, -1.35, 2.2]} castShadow receiveShadow>
        <boxGeometry args={[1.5, 0.3, 0.8]} />
        <meshPhongMaterial color="#c4a57b" />
      </mesh>

      {/* Porch Columns */}
      <mesh position={[-0.7, -0.9, 2.2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.15, 0.15, 1.2, 8]} />
        <meshPhongMaterial color="#e8d4b8" />
      </mesh>

      <mesh position={[0.7, -0.9, 2.2]} castShadow receiveShadow>
        <cylinderGeometry args={[0.15, 0.15, 1.2, 8]} />
        <meshPhongMaterial color="#e8d4b8" />
      </mesh>

      {/* Garden Element - Shrub 1 */}
      <mesh position={[-2, -1.2, 0]} castShadow receiveShadow>
        <sphereGeometry args={[0.5, 8, 8]} />
        <meshPhongMaterial color="#2d5016" />
      </mesh>

      {/* Garden Element - Shrub 2 */}
      <mesh position={[2, -1.2, 0]} castShadow receiveShadow>
        <sphereGeometry args={[0.5, 8, 8]} />
        <meshPhongMaterial color="#2d5016" />
      </mesh>

      {/* Decorative Lamp Post */}
      <mesh position={[-2.5, -0.8, -1.5]} castShadow receiveShadow>
        <cylinderGeometry args={[0.08, 0.08, 1.8, 6]} />
        <meshPhongMaterial color="#555555" />
      </mesh>

      <mesh position={[-2.5, 0.1, -1.5]} castShadow receiveShadow>
        <boxGeometry args={[0.25, 0.25, 0.25]} />
        <meshPhongMaterial color="#ffeb3b" />
      </mesh>
    </group>
  )
}
