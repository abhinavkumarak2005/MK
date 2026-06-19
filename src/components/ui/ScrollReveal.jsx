import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

/**
 * ScrollReveal — Wraps children and animates them on scroll entry.
 *
 * Props:
 *   - children: React nodes
 *   - delay: animation delay in seconds (default 0)
 *   - direction: 'up' | 'down' | 'left' | 'right' (default 'up')
 *   - className: additional CSS classes
 *   - once: only animate once (default true)
 */
export default function ScrollReveal({
  children,
  delay = 0,
  direction = 'up',
  className = '',
  once = true,
  amount = 0.2,
}) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once, amount })

  const directionMap = {
    up:    { hidden: { y: 40 },  visible: { y: 0 } },
    down:  { hidden: { y: -40 }, visible: { y: 0 } },
    left:  { hidden: { x: -60 }, visible: { x: 0 } },
    right: { hidden: { x: 60 },  visible: { x: 0 } },
  }

  const directionVariant = directionMap[direction] || directionMap.up

  const variants = {
    hidden: { opacity: 0, ...directionVariant.hidden },
    visible: {
      opacity: 1,
      ...directionVariant.visible,
      transition: {
        duration: 0.7,
        delay,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={variants}
      className={className}
    >
      {children}
    </motion.div>
  )
}
