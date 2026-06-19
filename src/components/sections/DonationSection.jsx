import { useState } from 'react'
import { motion } from 'framer-motion'
import OrnamentDivider from '../ui/OrnamentDivider'
import AmountChip from '../ui/AmountChip'
import DonateButton from '../ui/DonateButton'
import ScrollReveal from '../ui/ScrollReveal'
import { DONATION_AMOUNTS } from '../../utils/constants'
import { useDonation } from '../../hooks/useDonation'

/**
 * DonationSection — e-Hundi donation UI
 *
 * Future integration:
 *   - Donate Now → POST /api/donations
 *   - Razorpay modal initialization
 */
export default function DonationSection() {
  const {
    selectedAmount,
    customAmount,
    isCustom,
    handleAmountSelect,
    handleCustomInput,
    handleCustomFocus,
    handleDonate,
    finalAmount,
  } = useDonation()

  const [showCustomInput, setShowCustomInput] = useState(false)

  return (
    <section
      id="donation-section"
      style={{
        position: 'relative',
        padding: '80px 0',
        background: 'linear-gradient(135deg, #F8EDD4 0%, #FBF4E6 40%, #F2E4C4 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Top gold line */}
      <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(200,150,30,0.55) 40%, rgba(200,150,30,0.55) 60%, transparent)' }} />

      {/* Subtle vine decorations */}
      <div style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', opacity: 0.08 }}>
        <svg width="60" height="320" viewBox="0 0 60 320">
          <path d="M30,0 Q10,40 30,80 Q50,120 30,160 Q10,200 30,240 Q50,280 30,320" fill="none" stroke="#2D4A27" strokeWidth="2" />
        </svg>
      </div>
      <div style={{ position: 'absolute', right: 16, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none', opacity: 0.08 }}>
        <svg width="60" height="320" viewBox="0 0 60 320">
          <path d="M30,0 Q50,40 30,80 Q10,120 30,160 Q50,200 30,240 Q10,280 30,320" fill="none" stroke="#2D4A27" strokeWidth="2" />
        </svg>
      </div>

      {/* Content container */}
      <div style={{ maxWidth: '1100px', margin: '0 auto', padding: '0 48px', boxSizing: 'border-box' }}>

        {/* Section Header */}
        <ScrollReveal>
          <div style={{ textAlign: 'center', marginBottom: '56px' }}>
            <OrnamentDivider variant="gold" />
            <h2 style={{
              fontFamily: 'var(--font-subheading)',
              fontSize: 'clamp(1.6rem, 3vw, 2.4rem)',
              fontWeight: 700,
              color: 'var(--text-primary)',
              margin: '20px 0 6px',
            }}>
              Donation and e-Hundi
            </h2>
            <p style={{
              fontFamily: 'var(--font-italic)',
              fontSize: '1.05rem',
              fontWeight: 600,
              color: 'var(--temple-gold-dark)',
              fontStyle: 'italic',
              margin: '0 0 16px',
            }}>
              Divine Blessings Pot
            </p>
            <OrnamentDivider variant="gold" />
          </div>
        </ScrollReveal>

        {/* 3-column grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1.4fr 1fr',
          gap: '40px',
          alignItems: 'center',
        }}>

          {/* LEFT: Stone Hundi Pot */}
          <ScrollReveal direction="left">
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
              <div style={{ display: 'flex', gap: '10px', marginBottom: '4px' }}>
                <TrustBadgeMini label="Secure & Trusted" color="#2D4A27" />
                <TrustBadgeMini label="Instant" color="#C8961E" />
              </div>

              {/* Hundi pot image */}
              <motion.div
                style={{ position: 'relative' }}
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div style={{
                  position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)',
                  width: '160px', height: '24px',
                  background: 'radial-gradient(ellipse at center, rgba(200,150,30,0.18) 0%, transparent 70%)',
                  filter: 'blur(6px)',
                }} />
                <img
                  src="/assets/images/hundi_pot.png"
                  alt="Sacred Hundi Donation Pot"
                  style={{ maxWidth: '200px', width: '100%', objectFit: 'contain', filter: 'drop-shadow(0 6px 20px rgba(61,43,31,0.18))' }}
                />
              </motion.div>

              <div style={{
                padding: '8px 24px',
                borderRadius: '6px',
                background: 'var(--deep-maroon)',
                color: 'white',
                fontFamily: 'var(--font-subheading)',
                fontWeight: 700,
                fontSize: '0.85rem',
              }}>
                Hundi Pot
              </div>
            </div>
          </ScrollReveal>

          {/* CENTER: Amount Selection */}
          <ScrollReveal delay={0.1}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '20px' }}>
              {/* Amount chips */}
              <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '10px' }}>
                {DONATION_AMOUNTS.map((amount) => (
                  <AmountChip
                    key={amount}
                    amount={amount}
                    isSelected={selectedAmount === amount && !isCustom}
                    onClick={() => {
                      handleAmountSelect(amount)
                      setShowCustomInput(false)
                    }}
                  />
                ))}
                <button
                  className="amount-chip"
                  onClick={() => { setShowCustomInput(true); handleCustomFocus() }}
                  style={{
                    background: showCustomInput ? '#C8961E' : 'rgba(245,230,200,0.6)',
                    borderColor: showCustomInput ? '#C8961E' : 'rgba(200,150,30,0.35)',
                    color: showCustomInput ? 'white' : 'var(--text-primary)',
                    cursor: 'pointer',
                  }}
                >
                  Other
                </button>
              </div>

              {/* Custom amount input */}
              {showCustomInput && (
                <motion.div
                  style={{ display: 'flex', alignItems: 'center', gap: '8px' }}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <span style={{ fontFamily: 'var(--font-subheading)', color: 'var(--text-primary)', fontWeight: 700 }}>₹</span>
                  <input
                    id="custom-donation-input"
                    type="number"
                    placeholder="Enter amount"
                    value={customAmount}
                    onChange={handleCustomInput}
                    style={{
                      padding: '8px 16px',
                      borderRadius: '6px',
                      textAlign: 'center',
                      fontWeight: 600,
                      fontSize: '0.875rem',
                      outline: 'none',
                      border: '1.5px solid #C8961E',
                      background: 'rgba(245,230,200,0.7)',
                      fontFamily: 'var(--font-subheading)',
                      color: 'var(--text-primary)',
                      width: '140px',
                    }}
                  />
                </motion.div>
              )}

              {/* Trust badges grid */}
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', width: '100%' }}>
                {['Secure & Trusted', 'Instant Receipt', 'Supports Activities', 'Serve from Anywhere'].map((label) => (
                  <div
                    key={label}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      padding: '10px 8px',
                      borderRadius: '10px',
                      background: 'rgba(255,255,255,0.5)',
                      border: '1px solid rgba(200,150,30,0.15)',
                      textAlign: 'center',
                    }}
                  >
                    <span style={{ fontSize: '0.8rem', fontWeight: 500, color: 'var(--text-muted)', fontFamily: 'var(--font-body)' }}>
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* RIGHT: Golden Offering Pot + Make Your Offering card */}
          <ScrollReveal direction="right">
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px' }}>
              <div style={{ display: 'flex', gap: '10px', marginBottom: '4px' }}>
                <TrustBadgeMini label="Support" color="#C8961E" />
                <TrustBadgeMini label="Serve" color="#2D4A27" />
              </div>

              {/* Golden pot image */}
              <motion.div
                style={{ position: 'relative' }}
                animate={{ y: [5, -5, 5] }}
                transition={{ duration: 5, delay: 1, repeat: Infinity, ease: 'easeInOut' }}
              >
                <div style={{
                  position: 'absolute', bottom: 0, left: '50%', transform: 'translateX(-50%)',
                  width: '180px', height: '24px',
                  background: 'radial-gradient(ellipse at center, rgba(200,150,30,0.22) 0%, transparent 70%)',
                  filter: 'blur(6px)',
                }} />
                <img
                  src="/assets/images/golden_pot.png"
                  alt="Golden Offering Hundi Pot"
                  style={{ maxWidth: '180px', width: '100%', objectFit: 'contain', filter: 'drop-shadow(0 6px 24px rgba(200,150,10,0.25))' }}
                />
              </motion.div>

              {/* Make Your Offering card */}
              <div style={{
                width: '100%',
                borderRadius: '12px',
                padding: '20px',
                textAlign: 'center',
                background: 'linear-gradient(145deg, #FBF4E6, #F5E6C8)',
                border: '1px solid rgba(200,150,30,0.25)',
                boxShadow: '0 4px 20px rgba(61,43,31,0.10)',
                boxSizing: 'border-box',
              }}>
                <h3 style={{ fontFamily: 'var(--font-subheading)', fontWeight: 700, fontSize: '1rem', color: 'var(--text-primary)', margin: '0 0 6px' }}>
                  Make Your Offering
                </h3>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.85rem', color: 'var(--text-muted)', margin: '0 0 14px' }}>
                  Choose an amount or enter your own contribution.
                </p>
                {finalAmount > 0 && (
                  <motion.div
                    style={{ marginBottom: '10px', fontSize: '0.875rem', fontWeight: 600, color: 'var(--temple-gold-dark)', fontFamily: 'var(--font-subheading)' }}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                  >
                    Selected: ₹{finalAmount.toLocaleString('en-IN')}
                  </motion.div>
                )}
                <DonateButton
                  label="Donate Now"
                  size="lg"
                  variant="amber"
                  id="donation-section-donate-btn"
                  onClick={handleDonate}
                />
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      {/* Bottom gold line */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px', background: 'linear-gradient(90deg, transparent, rgba(200,150,30,0.55) 40%, rgba(200,150,30,0.55) 60%, transparent)' }} />
    </section>
  )
}

function TrustBadgeMini({ label, color }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '4px',
      padding: '8px 12px',
      borderRadius: '8px',
      background: 'rgba(255,255,255,0.6)',
      border: `1px solid ${color}25`,
      minWidth: '68px',
      textAlign: 'center',
    }}>
      <span style={{ fontSize: '0.75rem', fontWeight: 600, color, fontFamily: 'var(--font-body)', lineHeight: 1.3 }}>
        {label}
      </span>
    </div>
  )
}
