import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { Link } from 'react-router-dom'
import OrnamentDivider from '../ui/OrnamentDivider'

/**
 * Hero Section — Temple homepage hero.
 *
 * Layout:
 *   Left half: Sanskrit text + temple name + tagline + description + CTAs
 *   Right half: Ganesha deity illustration
 */
export default function Hero() {
  const containerRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const ganeshY = useTransform(scrollYProgress, [0, 1], ['0%', '20%'])
  const textOpacity = useTransform(scrollYProgress, [0, 0.5], [1, 0.4])

  return (
    <section
      ref={containerRef}
      id="hero-section"
      style={{
        position: 'relative',
        overflow: 'hidden',
        minHeight: '88vh',
        background: 'linear-gradient(135deg, #FEFAF0 0%, #F5E6C8 40%, #FAF0D8 70%, #F0E4C4 100%)',
      }}
    >
      {/* Subtle background texture */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
          backgroundImage: `repeating-linear-gradient(45deg, transparent, transparent 40px, rgba(200,150,30,0.012) 40px, rgba(200,150,30,0.012) 41px)`,
        }}
      />

      {/* Decorative arch — top center */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '600px',
          height: '300px',
          opacity: 0.04,
          pointerEvents: 'none',
        }}
      >
        <svg viewBox="0 0 600 300" width="100%" height="100%">
          <path d="M0,300 Q0,0 300,0 Q600,0 600,300" fill="none" stroke="#C8961E" strokeWidth="3" />
        </svg>
      </div>

      {/* ── MAIN CONTENT ── */}
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '56px 48px 48px',
          display: 'flex',
          flexDirection: 'row',
          alignItems: 'center',
          gap: '48px',
          minHeight: '84vh',
          boxSizing: 'border-box',
        }}
      >
        {/* ── LEFT COLUMN: Text content ── */}
        <motion.div
          style={{
            flex: '1 1 0',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            zIndex: 10,
            opacity: textOpacity,
            minWidth: 0,
          }}
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
        >
          {/* Sanskrit text */}
          <motion.span
            style={{
              display: 'block',
              fontFamily: 'var(--font-devanagari)',
              color: 'var(--temple-gold-dark)',
              fontSize: '1rem',
              letterSpacing: '0.05em',
            }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            श्री मामाकुला विनायगर देवस्थानम
          </motion.span>

          {/* Gold accent line */}
          <motion.div
            style={{
              height: '2px',
              borderRadius: '2px',
              background: 'linear-gradient(90deg, var(--temple-gold), var(--temple-gold-light))',
            }}
            initial={{ width: 0 }}
            animate={{ width: 72 }}
            transition={{ delay: 0.35, duration: 0.7 }}
          />

          {/* Main heading */}
          <motion.h1
            style={{
              fontFamily: 'var(--font-subheading)',
              fontSize: 'clamp(2rem, 4vw, 3.2rem)',
              fontWeight: 700,
              color: 'var(--text-primary)',
              lineHeight: 1.15,
              margin: 0,
            }}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.7 }}
          >
            Sri Manakula{' '}
            <span style={{ color: 'var(--forest-green)' }}>Vinayagar</span>
            <br />
            <span
              style={{
                background: 'linear-gradient(135deg, var(--deep-maroon) 0%, #9B2426 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}
            >
              Devasthanam
            </span>
          </motion.h1>

          {/* Tagline */}
          <motion.p
            style={{
              fontFamily: 'var(--font-italic)',
              fontSize: '1.15rem',
              fontWeight: 600,
              color: 'var(--text-secondary)',
              fontStyle: 'italic',
              margin: 0,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            Your Divine Guardian, Presiding in Grace and Tradition.
          </motion.p>

          {/* Description */}
          <motion.p
            style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.975rem',
              color: 'var(--text-muted)',
              lineHeight: 1.8,
              maxWidth: '480px',
              margin: 0,
            }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            An eternal sanctuary, guiding generations. Embrace divine blessings through sacred sevas and traditional worship. Our history is woven into the sacred stones, now extended through modern service.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            style={{ display: 'flex', gap: '16px', flexWrap: 'wrap', paddingTop: '4px' }}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.75, duration: 0.6 }}
          >
            <Link to="/history" id="hero-cta-history" style={{ textDecoration: 'none' }}>
              <button className="btn-primary">
                Embrace History
              </button>
            </Link>
            <Link to="/sevas" id="hero-cta-sevas" style={{ textDecoration: 'none' }}>
              <button className="btn-outline">
                Learn About Sevas
              </button>
            </Link>
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            style={{ display: 'flex', gap: '20px', flexWrap: 'wrap', paddingTop: '4px' }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.6 }}
          >
            {['Secure & Trusted', 'Instant Receipt', 'Serve from Anywhere'].map((label) => (
              <div key={label} style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ color: 'var(--temple-gold)', fontSize: '8px' }}>&#9670;</span>
                <span style={{
                  fontSize: '0.8rem',
                  fontWeight: 500,
                  color: 'var(--text-muted)',
                  fontFamily: 'var(--font-body)',
                }}>
                  {label}
                </span>
              </div>
            ))}
          </motion.div>
        </motion.div>

        {/* ── RIGHT COLUMN: Ganesha illustration ── */}
        <div
          style={{
            flex: '0 0 420px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            minHeight: '460px',
            zIndex: 10,
          }}
        >
          {/* Soft halo behind Ganesha */}
          <motion.div
            style={{
              position: 'absolute',
              width: '440px',
              height: '440px',
              borderRadius: '50%',
              background: 'radial-gradient(ellipse at center, rgba(200,150,30,0.1) 0%, rgba(232,120,10,0.04) 50%, transparent 72%)',
              filter: 'blur(16px)',
            }}
            animate={{ scale: [1, 1.06, 1], opacity: [0.6, 0.9, 0.6] }}
            transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          />

          {/* Ornate arch frame — behind image */}
          <div
            style={{ position: 'absolute', zIndex: 5, width: '90%', maxWidth: '420px', opacity: 0.1 }}
          >
            <svg viewBox="0 0 400 500" width="100%">
              <path d="M50,480 L50,180 Q50,20 200,20 Q350,20 350,180 L350,480" fill="none" stroke="#C8961E" strokeWidth="4" />
              <path d="M80,480 L80,190 Q80,60 200,60 Q320,60 320,190 L320,480" fill="none" stroke="#C8961E" strokeWidth="2" opacity="0.5" />
              <circle cx="200" cy="20" r="12" fill="none" stroke="#C8961E" strokeWidth="2" />
              <circle cx="200" cy="20" r="6" fill="#C8961E" opacity="0.5" />
            </svg>
          </div>

          {/* Ganesha image with parallax */}
          <motion.div
            style={{ y: ganeshY, position: 'relative', zIndex: 10 }}
            initial={{ opacity: 0, scale: 0.88, y: 32 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.35, ease: [0.4, 0, 0.2, 1] }}
          >
            <div
              style={{
                padding: '6px',
                borderRadius: '50% 50% 48% 48%',
                background: 'linear-gradient(135deg, rgba(200,150,30,0.25) 0%, rgba(232,184,75,0.15) 50%, rgba(200,150,30,0.25) 100%)',
              }}
            >
              <img
                src="/assets/images/ganesha_hero.png"
                alt="Lord Ganesha — Sri Manakula Vinayagar"
                id="ganesha-hero-image"
                style={{
                  width: '100%',
                  maxWidth: '400px',
                  height: 'auto',
                  objectFit: 'contain',
                  borderRadius: '50% 50% 46% 46%',
                  filter: 'drop-shadow(0 16px 48px rgba(200,120,10,0.2))',
                  display: 'block',
                  position: 'relative',
                  zIndex: 10,
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>

      {/* Bottom wave transition */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0 }}>
        <svg viewBox="0 0 1440 48" preserveAspectRatio="none" height="48" width="100%">
          <path d="M0,0 C240,48 480,48 720,24 C960,0 1200,48 1440,24 L1440,48 L0,48Z" fill="rgba(251,244,230,0.5)" />
        </svg>
        <div style={{ height: '1px', background: 'linear-gradient(90deg, transparent, rgba(200,150,30,0.5) 30%, rgba(232,184,75,0.6) 50%, rgba(200,150,30,0.5) 70%, transparent)' }} />
      </div>
    </section>
  )
}
