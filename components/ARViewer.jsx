'use client'

import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'

export default function ARViewer({ property }) {
  const [isARSupported, setIsARSupported] = useState(false)
  const [isARActive, setIsARActive] = useState(false)
  const videoRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    // Check if WebXR is supported
    const checkARSupport = async () => {
      if ('XRSession' in window) {
        try {
          const supported = await navigator.xr?.isSessionSupported('immersive-ar')
          setIsARSupported(supported)
        } catch (e) {
          setIsARSupported(false)
        }
      } else {
        setIsARSupported(false)
      }
    }

    checkARSupport()
  }, [])

  const startARSession = async () => {
    try {
      const session = await navigator.xr.requestSession('immersive-ar', {
        requiredFeatures: ['hit-test'],
        optionalFeatures: ['dom-overlay', 'dom-overlay-for-handheld-ar'],
        domOverlay: { root: document.body },
      })

      setIsARActive(true)

      // Simple AR visualization - show property model overlay
      if (videoRef.current && canvasRef.current) {
        const ctx = canvasRef.current.getContext('2d')

        // Draw a simple property representation
        const animate = () => {
          ctx.fillStyle = 'rgba(0, 0, 0, 0.1)'
          ctx.fillRect(0, 0, canvasRef.current.width, canvasRef.current.height)

          // Draw property overlay
          ctx.fillStyle = '#d4c5b9'
          ctx.fillRect(100, 150, 200, 150)

          ctx.fillStyle = '#8b7355'
          ctx.beginPath()
          ctx.moveTo(150, 150)
          ctx.lineTo(200, 50)
          ctx.lineTo(250, 150)
          ctx.closePath()
          ctx.fill()

          // Windows
          ctx.fillStyle = '#87ceeb'
          ctx.fillRect(130, 180, 30, 30)
          ctx.fillRect(220, 180, 30, 30)

          requestAnimationFrame(animate)
        }

        animate()
      }
    } catch (error) {
      console.error('AR not available:', error)
      setIsARActive(false)
    }
  }

  const stopARSession = () => {
    setIsARActive(false)
  }

  return (
    <div className="w-full bg-background rounded-sm overflow-hidden">
      <div className="relative">
        {/* Video/Canvas Container */}
        <div className="relative w-full bg-gradient-to-b from-background to-secondary aspect-video rounded-sm overflow-hidden">
          <video
            ref={videoRef}
            className="w-full h-full object-cover"
            playsInline
            autoPlay
          />
          <canvas
            ref={canvasRef}
            className="absolute inset-0 w-full h-full"
            style={{ display: isARActive ? 'block' : 'none' }}
          />

          {/* AR Status Overlay */}
          {isARActive && (
            <motion.div
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/20 backdrop-blur-sm"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                className="w-12 h-12 border-2 border-primary border-t-transparent rounded-full mb-4"
              />
              <p className="text-white font-light">
                Scanning environment for placement...
              </p>
            </motion.div>
          )}

          {/* Fallback Message */}
          {!isARSupported && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
              <div className="text-center text-white">
                <p className="font-light">
                  AR not supported on this device
                </p>
                <p className="text-sm text-gray-300 mt-2">
                  Use a compatible mobile device for best experience
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="p-6 bg-secondary border-t border-border">
          <div className="flex flex-col gap-4">
            {isARSupported ? (
              <>
                <motion.button
                  onClick={isARActive ? stopARSession : startARSession}
                  className={`w-full py-3 rounded-sm font-light transition duration-300 ${
                    isARActive
                      ? 'bg-destructive text-destructive-foreground'
                      : 'bg-primary text-primary-foreground hover:bg-opacity-90'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {isARActive ? 'Stop AR Experience' : 'View in AR'}
                </motion.button>
                <p className="text-xs text-gray-600 text-center font-light">
                  Place {property.name} in your space and walk around it
                </p>
              </>
            ) : (
              <div className="text-center py-4">
                <p className="text-gray-600 font-light">
                  AR requires a compatible device with WebXR support
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  Try the 3D viewer instead for a full interactive experience
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
