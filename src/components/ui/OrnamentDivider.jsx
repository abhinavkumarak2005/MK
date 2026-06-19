import { motion } from 'framer-motion'

/**
 * OrnamentDivider — Decorative SVG temple ornament between sections
 *
 * Renders an elegant divider line with a central lotus/Om symbol
 * and vine-inspired decorative elements in temple gold tones.
 *
 * Props:
 *   - variant: 'gold' | 'green' | 'maroon' (default 'gold')
 *   - label: optional text label in center (overrides icon)
 *   - className: additional CSS classes
 */
export default function OrnamentDivider({ variant = 'gold', label = null, className = '' }) {
  const colors = {
    gold: { line: '#C8961E', center: '#9A6F0A', bg: 'rgba(200,150,30,0.12)' },
    green: { line: '#3D6135', center: '#2D4A27', bg: 'rgba(45,74,39,0.08)' },
    maroon: { line: '#7B1F20', center: '#5A1315', bg: 'rgba(123,31,32,0.08)' },
  }
  const c = colors[variant] || colors.gold

  return (
    <div className={`flex items-center gap-4 my-4 ${className}`}>
      {/* Left decorative vine line */}
      <motion.div
        className="flex-1 flex items-center gap-1"
        initial={{ opacity: 0, scaleX: 0 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
        style={{ transformOrigin: 'right' }}
      >
        <svg height="16" width="100%" viewBox="0 0 300 16" preserveAspectRatio="none">
          <line x1="0" y1="8" x2="270" y2="8" stroke={c.line} strokeWidth="1.5" strokeOpacity="0.4" />
          <circle cx="280" cy="8" r="3" fill={c.line} fillOpacity="0.5" />
          <circle cx="290" cy="8" r="2" fill={c.line} fillOpacity="0.7" />
          <circle cx="298" cy="8" r="1.5" fill={c.line} fillOpacity="0.9" />
        </svg>
      </motion.div>

      {/* Center ornament */}
      <motion.div
        className="shrink-0 flex items-center gap-2"
        initial={{ opacity: 0, scale: 0.6, rotate: -10 }}
        whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
      >
        {label ? (
          <span
            className="px-4 py-1 rounded-full text-xs font-semibold tracking-wider"
            style={{
              fontFamily: 'var(--font-subheading)',
              color: c.center,
              background: c.bg,
              border: `1px solid ${c.line}50`,
            }}
          >
            {label}
          </span>
        ) : (
          <svg width="48" height="24" viewBox="0 0 48 24">
            {/* Lotus / diamond ornament */}
            <polygon
              points="24,2 30,10 24,18 18,10"
              fill="none"
              stroke={c.line}
              strokeWidth="1.5"
              strokeOpacity="0.8"
            />
            <circle cx="24" cy="10" r="3.5" fill={c.center} fillOpacity="0.6" />
            <circle cx="8" cy="10" r="2" fill={c.line} fillOpacity="0.5" />
            <circle cx="40" cy="10" r="2" fill={c.line} fillOpacity="0.5" />
            {/* Small petals */}
            <path d="M24,2 Q28,6 24,10 Q20,6 24,2Z" fill={c.line} fillOpacity="0.25" />
            <path d="M30,10 Q26,14 24,10 Q28,6 30,10Z" fill={c.line} fillOpacity="0.25" />
            <path d="M24,18 Q20,14 24,10 Q28,14 24,18Z" fill={c.line} fillOpacity="0.25" />
            <path d="M18,10 Q22,6 24,10 Q20,14 18,10Z" fill={c.line} fillOpacity="0.25" />
          </svg>
        )}
      </motion.div>

      {/* Right decorative vine line */}
      <motion.div
        className="flex-1 flex items-center gap-1"
        initial={{ opacity: 0, scaleX: 0 }}
        whileInView={{ opacity: 1, scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, ease: [0.4, 0, 0.2, 1] }}
        style={{ transformOrigin: 'left' }}
      >
        <svg height="16" width="100%" viewBox="0 0 300 16" preserveAspectRatio="none">
          <circle cx="2" cy="8" r="1.5" fill={c.line} fillOpacity="0.9" />
          <circle cx="10" cy="8" r="2" fill={c.line} fillOpacity="0.7" />
          <circle cx="20" cy="8" r="3" fill={c.line} fillOpacity="0.5" />
          <line x1="30" y1="8" x2="300" y2="8" stroke={c.line} strokeWidth="1.5" strokeOpacity="0.4" />
        </svg>
      </motion.div>
    </div>
  )
}
