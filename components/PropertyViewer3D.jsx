'use client'

import { Canvas } from '@react-three/fiber'
import {
  PerspectiveCamera,
  OrbitControls,
  Environment,
  Stage,
} from '@react-three/drei'
import { Suspense } from 'react'
import PropertyModel from './PropertyModel'

export default function PropertyViewer3D({ property }) {
  return (
    <div className="w-full h-full bg-gradient-to-b from-background to-secondary rounded-sm overflow-hidden">
      <Canvas
        dpr={[1, 2]}
        performance={{ current: 1 }}
        className="w-full h-full"
      >
        <PerspectiveCamera makeDefault fov={50} position={[0, 2, 5]} />
        
        <Suspense fallback={null}>
          <Stage
            adjustCamera={1.5}
            environment="studio"
            intensity={0.8}
          >
            <PropertyModel propertyName={property.name} />
          </Stage>
        </Suspense>

        <OrbitControls
          autoRotate
          autoRotateSpeed={4}
          enableZoom={true}
          enablePan={true}
          minDistance={2}
          maxDistance={20}
          dampingFactor={0.05}
          rotateSpeed={1}
        />

        <Environment preset="studio" />
      </Canvas>

      {/* Instructions Overlay */}
      <div className="absolute top-4 right-4 bg-black/50 text-white px-4 py-2 rounded-sm text-sm font-light backdrop-blur-sm">
        <p className="text-xs">Drag to rotate • Scroll to zoom</p>
      </div>
    </div>
  )
}
