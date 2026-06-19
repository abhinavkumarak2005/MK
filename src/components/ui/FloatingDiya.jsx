import { motion } from 'framer-motion'

/**
 * FloatingDiya — Animated floating oil lamp (diya) decoration
 *
 * Pure SVG illustration of a traditional oil lamp with animated flame.
 * Used in hero and donation sections for sacred atmosphere.
 *
 * Props:
 *   - size: number (default 60) — width/height in px
 *   - delay: animation delay in seconds
 *   - className: additional CSS classes
 *   - glowColor: hex color for the glow (default golden)
 */
export default function FloatingDiya({ size = 60, delay = 0, className = '', glowColor = '#E8780A' }) {
  return (
    <motion.div
      className={`pointer-events-none select-none ${className}`}
      initial={{ y: 0, opacity: 0.85 }}
      animate={{
        y: [-8, 4, -8],
        opacity: [0.85, 1, 0.85],
      }}
      transition={{
        duration: 4.5,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      style={{ width: size, height: size + 20 }}
    >
      {/* Sacred glow around diya */}
      <motion.div
        className="absolute rounded-full"
        style={{
          width: size * 1.6,
          height: size * 1.6,
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          background: `radial-gradient(ellipse at center, ${glowColor}22 0%, transparent 70%)`,
          pointerEvents: 'none',
        }}
        animate={{
          scale: [1, 1.3, 1],
          opacity: [0.5, 0.9, 0.5],
        }}
        transition={{
          duration: 2.5,
          delay: delay + 0.5,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <svg
        width={size}
        height={size + 20}
        viewBox="0 0 60 80"
        style={{ position: 'relative', zIndex: 1 }}
      >
        {/* Flame */}
        <motion.g
          animate={{
            scaleX: [1, 1.1, 0.95, 1],
            scaleY: [1, 0.95, 1.05, 1],
          }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut', delay }}
          style={{ transformOrigin: '30px 28px' }}
        >
          {/* Outer flame */}
          <path
            d="M30,5 C36,12 40,18 38,26 C36,33 30,35 30,35 C30,35 24,33 22,26 C20,18 24,12 30,5Z"
            fill={`url(#flameGrad${delay})`}
            opacity="0.9"
          />
          {/* Inner flame */}
          <path
            d="M30,14 C33,18 34,22 33,27 C32,31 30,32 30,32 C30,32 28,31 27,27 C26,22 27,18 30,14Z"
            fill="#FFF9E6"
            opacity="0.7"
          />
        </motion.g>

        {/* Wick */}
        <line x1="30" y1="35" x2="30" y2="38" stroke="#5A3E28" strokeWidth="1.5" />

        {/* Oil lamp body */}
        <ellipse cx="30" cy="46" rx="16" ry="5" fill="url(#lampGrad)" />
        <path
          d="M14,46 Q14,54 30,56 Q46,54 46,46"
          fill="url(#lampBodyGrad)"
        />
        {/* Lamp base */}
        <ellipse cx="30" cy="55" rx="10" ry="3" fill="#8B6347" opacity="0.6" />
        <rect x="22" y="55" width="16" height="3" rx="1.5" fill="url(#baseGrad)" />
        <ellipse cx="30" cy="58" rx="14" ry="3.5" fill="url(#footGrad)" />

        {/* Spout */}
        <path d="M44,43 L54,40 L52,44 L44,46Z" fill="url(#lampGrad)" />

        {/* Decorative lines on lamp */}
        <path d="M18,50 Q30,52 42,50" stroke="#C8961E" strokeWidth="0.8" fill="none" opacity="0.5" />

        {/* Gradient definitions */}
        <defs>
          <radialGradient id={`flameGrad${delay}`} cx="50%" cy="60%" r="50%">
            <stop offset="0%" stopColor="#FFF9E6" />
            <stop offset="40%" stopColor="#FBBF24" />
            <stop offset="100%" stopColor={glowColor} stopOpacity="0" />
          </radialGradient>
          <linearGradient id="lampGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E8B84B" />
            <stop offset="50%" stopColor="#C8961E" />
            <stop offset="100%" stopColor="#9A6F0A" />
          </linearGradient>
          <linearGradient id="lampBodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#C8961E" />
            <stop offset="100%" stopColor="#8B6347" />
          </linearGradient>
          <linearGradient id="baseGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#9A6F0A" />
            <stop offset="50%" stopColor="#C8961E" />
            <stop offset="100%" stopColor="#9A6F0A" />
          </linearGradient>
          <linearGradient id="footGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#E8B84B" />
            <stop offset="100%" stopColor="#9A6F0A" />
          </linearGradient>
        </defs>
      </svg>
    </motion.div>
  )
}
