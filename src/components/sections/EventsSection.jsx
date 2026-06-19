import ScrollReveal from '../ui/ScrollReveal'
import EventCard from '../ui/EventCard'
import OrnamentDivider from '../ui/OrnamentDivider'
import { EVENTS } from '../../utils/constants'

/**
 * EventsSection — Upcoming events display
 *
 * Layout: Left panel (header + description + QR) | Right panel (event cards)
 *
 * Future: Data from GET /api/events
 */
export default function EventsSection() {
  return (
    <section
      id="events-section"
      style={{
        padding: '80px 0',
        background: 'linear-gradient(135deg, #F5E6C8 0%, #FBF4E6 60%, #F2E4C4 100%)',
        position: 'relative',
      }}
    >
      {/* Top line */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(200,150,30,0.5) 40%, transparent)' }} />

      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 48px', boxSizing: 'border-box' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '56px', alignItems: 'start' }}>

          {/* ── LEFT: Title + Description + QR ── */}
          <ScrollReveal direction="left">
            <OrnamentDivider variant="gold" />
            <h2 style={{
              fontFamily: 'var(--font-subheading)',
              fontSize: 'clamp(1.6rem, 3vw, 2.4rem)',
              fontWeight: 700,
              color: 'var(--text-primary)',
              margin: '18px 0 12px',
            }}>
              Upcoming Events
            </h2>
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '0.95rem',
              color: 'var(--text-muted)',
              lineHeight: 1.8,
              margin: '0 0 28px',
              maxWidth: '420px',
            }}>
              Celebrate sacred festivals and auspicious occasions at Sri Manakula Vinayagar Devasthanam. Join us in divine worship and traditional ceremonies.
            </p>

            {/* QR / Donate panel */}
            <div style={{
              borderRadius: '12px',
              padding: '28px 24px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '14px',
              textAlign: 'center',
              background: 'linear-gradient(145deg, #F0E4C4, #FAF2DC)',
              border: '1px solid rgba(200,150,30,0.2)',
              minHeight: '200px',
            }}>
              {/* Decorative QR code */}
              <div style={{ background: 'white', border: '1.5px solid rgba(200,150,30,0.28)', borderRadius: '8px', padding: '8px' }}>
                <svg width="80" height="80" viewBox="0 0 80 80">
                  <rect x="4" y="4" width="24" height="24" fill="none" stroke="#1E3219" strokeWidth="3" rx="2" />
                  <rect x="8" y="8" width="16" height="16" fill="#1E3219" rx="1" />
                  <rect x="52" y="4" width="24" height="24" fill="none" stroke="#1E3219" strokeWidth="3" rx="2" />
                  <rect x="56" y="8" width="16" height="16" fill="#1E3219" rx="1" />
                  <rect x="4" y="52" width="24" height="24" fill="none" stroke="#1E3219" strokeWidth="3" rx="2" />
                  <rect x="8" y="56" width="16" height="16" fill="#1E3219" rx="1" />
                  <rect x="34" y="34" width="4" height="4" fill="#1E3219" />
                  <rect x="42" y="34" width="4" height="4" fill="#1E3219" />
                  <rect x="38" y="42" width="4" height="4" fill="#1E3219" />
                  <rect x="34" y="58" width="4" height="4" fill="#1E3219" />
                  <rect x="46" y="38" width="4" height="4" fill="#1E3219" />
                  <rect x="58" y="34" width="4" height="4" fill="#1E3219" />
                  <rect x="62" y="46" width="4" height="4" fill="#1E3219" />
                  <rect x="54" y="54" width="4" height="4" fill="#1E3219" />
                </svg>
              </div>
              <div>
                <h3 style={{ fontFamily: 'var(--font-subheading)', fontWeight: 700, fontSize: '0.95rem', color: 'var(--text-primary)', margin: '0 0 4px' }}>
                  Scan &amp; Donate
                </h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.8rem', color: 'var(--text-muted)', margin: 0, lineHeight: 1.5 }}>
                  Scan the QR code to make your offering
                </p>
              </div>
              <div style={{ display: 'flex', gap: '20px', justifyContent: 'center' }}>
                {['Secure', 'Supports', 'Serve'].map((label) => (
                  <div key={label} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px' }}>
                    <span style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--text-muted)', fontFamily: 'var(--font-body)' }}>
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* ── RIGHT: Event cards ── */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <ScrollReveal direction="right" style={{ marginBottom: '8px' }}>
              <h3 style={{ fontFamily: 'var(--font-subheading)', fontSize: '1.15rem', fontWeight: 700, color: 'var(--text-primary)', margin: '0 0 8px' }}>
                Upcoming Events
              </h3>
              <OrnamentDivider variant="gold" />
            </ScrollReveal>

            {/* Event cards */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
              {EVENTS.map((event, index) => (
                <EventCard key={event.id} event={event} index={index} />
              ))}
            </div>

            {/* View all CTA */}
            <ScrollReveal delay={0.4}>
              <a
                href="/events"
                id="view-all-events-btn"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '8px',
                  padding: '9px 22px',
                  borderRadius: '6px',
                  fontSize: '0.875rem',
                  fontWeight: 600,
                  background: 'transparent',
                  border: '1.5px solid #C8961E',
                  color: 'var(--temple-gold-dark)',
                  textDecoration: 'none',
                  fontFamily: 'var(--font-subheading)',
                  transition: 'background 0.2s ease, color 0.2s ease',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = '#C8961E'; e.currentTarget.style.color = 'white' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--temple-gold-dark)' }}
              >
                View All Events &rarr;
              </a>
            </ScrollReveal>
          </div>
        </div>
      </div>

      {/* Bottom line */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(200,150,30,0.5) 40%, transparent)' }} />
    </section>
  )
}
