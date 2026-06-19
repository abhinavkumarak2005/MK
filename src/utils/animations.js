// ============================================================
// FRAMER MOTION ANIMATION VARIANTS
// Centralized animation presets for the entire application
// ============================================================

// Standard fade-in with upward motion (most common)
export const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.4, 0, 0.2, 1] },
  },
}

// Fade in from left
export const slideInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] },
  },
}

// Fade in from right
export const slideInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.4, 0, 0.2, 1] },
  },
}

// Stagger container — children animate one after another
export const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
}

// Stagger item (use as child of staggerContainer)
export const staggerItem = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
  },
}

// Card hover animation
export const cardHover = {
  rest: {
    y: 0,
    boxShadow: '0 4px 24px rgba(61, 43, 31, 0.12)',
    transition: { duration: 0.3, ease: 'easeOut' },
  },
  hover: {
    y: -8,
    boxShadow: '0 12px 40px rgba(200, 150, 30, 0.22)',
    transition: { duration: 0.3, ease: 'easeOut' },
  },
}

// Sacred glow pulse
export const sacredGlow = {
  initial: { opacity: 0.6, scale: 1 },
  animate: {
    opacity: [0.6, 1, 0.6],
    scale: [1, 1.05, 1],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

// Floating diya animation
export const floatLoop = {
  initial: { y: 0 },
  animate: {
    y: [-10, 0, -10],
    transition: {
      duration: 4.5,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

// Floating with delay
export const floatLoopDelayed = {
  initial: { y: -5 },
  animate: {
    y: [5, -5, 5],
    transition: {
      duration: 4.5,
      delay: 2,
      repeat: Infinity,
      ease: 'easeInOut',
    },
  },
}

// Page transition
export const pageTransition = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
  },
}

// Scale in (for logo, icons)
export const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.4, 0, 0.2, 1] },
  },
}

// Donation amount chip ripple on select
export const chipSelect = {
  tap: { scale: 0.95 },
  hover: { scale: 1.05 },
}

// Vine/ornament draw animation (SVG)
export const vineDrawVariant = {
  hidden: { pathLength: 0, opacity: 0 },
  visible: {
    pathLength: 1,
    opacity: 1,
    transition: { duration: 2, ease: 'easeInOut' },
  },
}
