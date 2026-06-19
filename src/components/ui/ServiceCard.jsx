import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { cardHover, staggerItem } from '../../utils/animations'

/**
 * ServiceCard — Temple service display card
 *
 * Parchment-styled card with:
 * - Service illustration (image)
 * - Service title (Cinzel font)
 * - Short description
 * - "Book Now" CTA button
 *
 * Props:
 *   - service: { id, title, description, image, price, duration, slug }
 *
 * Future: onBook callback will navigate to /book-pooja?seva=slug
 * and the backend call will be POST /api/sevas/book
 */
export default function ServiceCard({ service }) {
  return (
    <motion.div
      variants={staggerItem}
      initial="rest"
      whileHover="hover"
      animate="rest"
      className="relative flex flex-col rounded-xl overflow-hidden"
      style={{
        background: 'linear-gradient(145deg, #FBF4E6 0%, #F5E6C8 100%)',
        border: '1px solid rgba(200, 150, 30, 0.25)',
        boxShadow: '0 4px 24px rgba(61, 43, 31, 0.10)',
      }}
    >
      {/* Decorative corner ornaments */}
      <div className="absolute top-2 left-2 w-6 h-6 pointer-events-none opacity-40">
        <svg viewBox="0 0 20 20"><path d="M0,20 L0,0 L20,0" fill="none" stroke="#C8961E" strokeWidth="2"/></svg>
      </div>
      <div className="absolute top-2 right-2 w-6 h-6 pointer-events-none opacity-40">
        <svg viewBox="0 0 20 20"><path d="M20,20 L20,0 L0,0" fill="none" stroke="#C8961E" strokeWidth="2"/></svg>
      </div>
      <div className="absolute bottom-2 left-2 w-6 h-6 pointer-events-none opacity-40">
        <svg viewBox="0 0 20 20"><path d="M0,0 L0,20 L20,20" fill="none" stroke="#C8961E" strokeWidth="2"/></svg>
      </div>
      <div className="absolute bottom-2 right-2 w-6 h-6 pointer-events-none opacity-40">
        <svg viewBox="0 0 20 20"><path d="M20,0 L20,20 L0,20" fill="none" stroke="#C8961E" strokeWidth="2"/></svg>
      </div>

      {/* Service Image */}
      <div className="relative overflow-hidden" style={{ height: '180px', background: '#F0E4C4' }}>
        <motion.img
          src={service.image}
          alt={service.title}
          className="w-full h-full object-cover object-top"
          variants={{
            rest: { scale: 1 },
            hover: { scale: 1.05, transition: { duration: 0.5, ease: 'easeOut' } },
          }}
          loading="lazy"
        />
        {/* Price badge */}
        <div
          className="absolute top-3 right-3 px-2 py-1 rounded-full text-xs font-bold"
          style={{
            background: 'linear-gradient(135deg, #C8961E, #E8B84B)',
            color: 'white',
            fontFamily: 'var(--font-subheading)',
          }}
        >
          {service.price}
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-5 gap-3">
        {/* Gold line accent */}
        <div className="w-12 h-0.5 rounded" style={{ background: 'linear-gradient(90deg, #C8961E, #E8B84B)' }} />

        <h3
          className="text-lg font-bold leading-tight"
          style={{ fontFamily: 'var(--font-subheading)', color: 'var(--text-primary)' }}
        >
          {service.title}
        </h3>

        <p
          className="text-sm leading-relaxed flex-1"
          style={{ fontFamily: 'var(--font-body)', color: 'var(--text-muted)', lineHeight: '1.6' }}
        >
          {service.description}
        </p>

        {/* Duration tag */}
        {service.duration && (
          <span
            className="text-xs font-medium"
            style={{ color: 'var(--temple-gold-dark)', fontFamily: 'var(--font-body)' }}
          >
            {service.duration}
          </span>
        )}

        {/* Book Now Button */}
        <Link
          to={`/book-pooja?seva=${service.slug}`}
          id={`book-now-${service.id}`}
          className="block"
        >
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.97 }}
            className="w-full py-2.5 rounded text-sm font-semibold tracking-wide"
            style={{
              background: '#7B1F20',
              color: '#FEFAF0',
              fontFamily: 'var(--font-subheading)',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            Book Now
          </motion.button>
        </Link>
      </div>
    </motion.div>
  )
}
