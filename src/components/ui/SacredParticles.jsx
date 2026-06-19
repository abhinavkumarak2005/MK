import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

/**
 * SacredParticles — Ambient sacred particle effect
 *
 * Renders subtle upward-drifting particles (like incense smoke or divine energy)
 * in the hero section background for atmospheric depth.
 *
 * Performance: Uses only CSS transforms (GPU-accelerated).
 * Max 16 particles to stay lightweight.
 */
export default function SacredParticles({ count = 16, className = '' }) {
  const [particles, setParticles] = useState([])

  useEffect(() => {
    const generated = Array.from({ length: count }, (_, i) => ({
      id: i,
      x: Math.random() * 100,        // % from left
      size: Math.random() * 4 + 2,   // 2-6px
      duration: Math.random() * 8 + 6, // 6-14s
      delay: Math.random() * 10,      // 0-10s stagger
      opacity: Math.random() * 0.4 + 0.1, // 0.1-0.5
      isGold: Math.random() > 0.5,
    }))
    setParticles(generated)
  }, [count])

  return (
    <div
      className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}
      aria-hidden="true"
    >
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full"
          style={{
            left: `${p.x}%`,
            bottom: '-10px',
            width: p.size,
            height: p.size,
            background: p.isGold
              ? 'radial-gradient(circle, #E8B84B, #C8961E)'
              : 'radial-gradient(circle, #F5E6C8, #E8D0A0)',
            opacity: p.opacity,
          }}
          animate={{
            y: [0, -window.innerHeight * 0.7],
            x: [0, (Math.random() - 0.5) * 60],
            opacity: [0, p.opacity, p.opacity * 0.5, 0],
            scale: [0.5, 1, 0.8, 0.2],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'linear',
          }}
        />
      ))}

      {/* Large ambient glow blobs */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: '400px',
          height: '400px',
          top: '10%',
          right: '5%',
          background: 'radial-gradient(ellipse at center, rgba(200, 150, 30, 0.06) 0%, transparent 70%)',
          filter: 'blur(40px)',
        }}
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute rounded-full"
        style={{
          width: '300px',
          height: '300px',
          bottom: '20%',
          left: '8%',
          background: 'radial-gradient(ellipse at center, rgba(200, 150, 30, 0.05) 0%, transparent 70%)',
          filter: 'blur(30px)',
        }}
        animate={{
          scale: [1, 1.15, 1],
          opacity: [0.4, 0.7, 0.4],
        }}
        transition={{ duration: 7, delay: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}
