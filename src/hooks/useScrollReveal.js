import { useEffect, useRef, useState } from 'react'

/**
 * useScrollReveal — Custom hook using IntersectionObserver
 * Detects when an element enters the viewport to trigger animations.
 *
 * Usage:
 *   const [ref, inView] = useScrollReveal({ threshold: 0.2 })
 *   <div ref={ref} className={inView ? 'reveal-visible' : 'reveal-hidden'} />
 *
 * Future consideration: Can be replaced with Framer Motion's useInView
 * for more fine-grained control per element.
 */
export function useScrollReveal({ threshold = 0.15, rootMargin = '0px 0px -50px 0px' } = {}) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const element = ref.current
    if (!element) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true)
          // Once triggered, stop observing (no need to re-animate)
          observer.unobserve(element)
        }
      },
      { threshold, rootMargin }
    )

    observer.observe(element)

    return () => {
      if (element) observer.unobserve(element)
    }
  }, [threshold, rootMargin])

  return [ref, inView]
}
