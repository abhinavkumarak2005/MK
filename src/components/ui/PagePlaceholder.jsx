import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

/**
 * PagePlaceholder — Template for non-homepage pages
 *
 * Provides a beautiful, consistently styled placeholder for all
 * secondary pages (About, History, Sevas, etc.) until they are
 * fully designed.
 *
 * Props:
 *   - title: page title
 *   - description: short page description
 *   - icon: emoji or SVG (optional)
 *   - color: theme color (optional)
 */
export default function PagePlaceholder({
  title = 'Coming Soon',
  description = 'This page is being crafted with divine care.',
  icon = '🕉️',
  color = '#C8961E',
}) {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center text-center px-6 py-24"
      style={{ background: 'linear-gradient(145deg, #FBF4E6 0%, #F5E6C8 100%)' }}
    >
      {/* Decorative top line */}
      <div className="w-32 h-0.5 mb-8 rounded" style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }} />

      {/* Icon */}
      <motion.div
        className="text-6xl mb-6"
        initial={{ scale: 0, rotate: -10 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: 'spring', stiffness: 200, damping: 15 }}
      >
        {icon}
      </motion.div>

      {/* Title */}
      <motion.h1
        className="text-4xl md:text-5xl font-bold mb-4"
        style={{ fontFamily: 'var(--font-subheading)', color: 'var(--text-primary)' }}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.7 }}
      >
        {title}
      </motion.h1>

      {/* Gold underline */}
      <motion.div
        className="h-0.5 mb-6 rounded mx-auto"
        style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }}
        initial={{ width: 0 }}
        animate={{ width: '120px' }}
        transition={{ delay: 0.4, duration: 0.8 }}
      />

      {/* Description */}
      <motion.p
        className="text-lg max-w-xl leading-relaxed mb-8"
        style={{ fontFamily: 'var(--font-italic)', color: 'var(--text-muted)', fontStyle: 'italic' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.7 }}
      >
        {description}
      </motion.p>

      {/* Sacred Om symbol */}
      <motion.div
        className="text-4xl mb-8 opacity-20"
        style={{ fontFamily: 'var(--font-devanagari)', color }}
        animate={{ opacity: [0.15, 0.3, 0.15] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        ॐ
      </motion.div>

      {/* Back to Home */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6, duration: 0.7 }}
      >
        <Link
          to="/"
          id="back-to-home-link"
          className="inline-flex items-center gap-2 px-8 py-3 rounded-full font-semibold text-sm"
          style={{
            background: `linear-gradient(135deg, ${color} 0%, #E8B84B 100%)`,
            color: 'white',
            textDecoration: 'none',
            fontFamily: 'var(--font-subheading)',
            boxShadow: `0 4px 20px ${color}40`,
          }}
        >
          ← Return to Temple
        </Link>
      </motion.div>

      {/* Decorative bottom line */}
      <div className="w-32 h-0.5 mt-8 rounded" style={{ background: `linear-gradient(90deg, transparent, ${color}, transparent)` }} />
    </main>
  )
}
