import { motion } from 'framer-motion'
import ScrollReveal from '../ui/ScrollReveal'
import ServiceCard from '../ui/ServiceCard'
import OrnamentDivider from '../ui/OrnamentDivider'
import { staggerContainer, staggerItem } from '../../utils/animations'
import { SERVICES } from '../../utils/constants'

/**
 * ServicesSection — Temple services grid
 *
 * 2×3 responsive grid of ServiceCard components
 */
export default function ServicesSection() {
  return (
    <section
      id="services-section"
      style={{
        padding: '80px 0',
        background: 'linear-gradient(145deg, #FEFAF0 0%, #FBF4E6 50%, #FEFAF0 100%)',
        position: 'relative',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 48px', boxSizing: 'border-box' }}>

        {/* Section header */}
        <ScrollReveal>
          <div style={{ marginBottom: '48px' }}>
            <OrnamentDivider variant="gold" />
            <div style={{ marginTop: '20px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <h2 style={{
                fontFamily: 'var(--font-subheading)',
                fontSize: 'clamp(1.6rem, 3vw, 2.4rem)',
                fontWeight: 700,
                color: 'var(--text-primary)',
                margin: 0,
              }}>
                Services
              </h2>
              <p style={{
                fontFamily: 'var(--font-italic)',
                fontSize: '1rem',
                color: 'var(--text-muted)',
                fontStyle: 'italic',
                margin: 0,
              }}>
                What we do and how we serve Lord Vinayagar
              </p>
            </div>
            <OrnamentDivider variant="gold" className="mt-4" />
          </div>
        </ScrollReveal>

        {/* Services grid */}
        <motion.div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: '28px',
          }}
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {SERVICES.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <ScrollReveal delay={0.4}>
          <div style={{ textAlign: 'center', marginTop: '48px' }}>
            <p style={{
              fontFamily: 'var(--font-italic)',
              fontSize: '0.975rem',
              color: 'var(--text-muted)',
              fontStyle: 'italic',
              marginBottom: '16px',
            }}>
              Explore all our sacred services and rituals dedicated to Lord Vinayagar
            </p>
            <a
              href="/sevas"
              id="view-all-sevas-btn"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                padding: '11px 28px',
                borderRadius: '6px',
                fontWeight: 600,
                fontSize: '0.875rem',
                background: '#2D4A27',
                color: '#E8D0A0',
                textDecoration: 'none',
                fontFamily: 'var(--font-subheading)',
                transition: 'background 0.2s ease',
              }}
              onMouseEnter={e => e.currentTarget.style.background = '#1E3219'}
              onMouseLeave={e => e.currentTarget.style.background = '#2D4A27'}
            >
              View All Services &rarr;
            </a>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
