import { motion } from 'framer-motion'
import { Calendar } from 'lucide-react'

/**
 * EventCard — Upcoming event card with scroll/parchment aesthetic
 *
 * Displays event with:
 * - Thumbnail image
 * - Event title + subtitle
 * - Date badge
 * - Short description
 *
 * Props:
 *   - event: { id, title, subtitle, description, date, image }
 *
 * Future: data from GET /api/events
 * Event registration: POST /api/events/register
 */
export default function EventCard({ event, index = 0 }) {
  return (
    <motion.div
      className="event-scroll"
      style={{ display: 'flex', gap: '14px', padding: '14px' }}
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.12, ease: [0.4, 0, 0.2, 1] }}
      whileHover={{ x: -3, transition: { duration: 0.2 } }}
    >
      {/* Event Image */}
      <div
        className="shrink-0 rounded-lg overflow-hidden"
        style={{ width: '80px', height: '80px', background: '#F0E4C4' }}
      >
        <img
          src={event.image}
          alt={event.title}
          className="w-full h-full object-cover object-top"
          loading="lazy"
        />
      </div>

      {/* Event Details */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', flex: 1, minWidth: 0 }}>
        {/* Subtitle */}
        <span
          className="text-xs font-semibold uppercase tracking-wider"
          style={{ color: 'var(--temple-gold-dark)', fontFamily: 'var(--font-subheading)' }}
        >
          {event.subtitle}
        </span>

        {/* Title */}
        <h4
          className="font-bold text-sm leading-tight"
          style={{ fontFamily: 'var(--font-subheading)', color: 'var(--text-primary)' }}
        >
          {event.title}
        </h4>

        {/* Description */}
        <p
          className="text-xs leading-relaxed line-clamp-2"
          style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-body)' }}
        >
          {event.description}
        </p>

        {/* Date */}
        <div className="flex items-center gap-1 mt-1">
          <Calendar size={11} color="var(--saffron)" />
          <span
            className="text-xs font-medium"
            style={{ color: 'var(--saffron)', fontFamily: 'var(--font-body)' }}
          >
            {event.date}
          </span>
        </div>
      </div>
    </motion.div>
  )
}
