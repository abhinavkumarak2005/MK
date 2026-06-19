import { motion } from 'framer-motion'
import { useDonation } from '../../hooks/useDonation'
import AmountChip from '../ui/AmountChip'
import DonateButton from '../ui/DonateButton'
import { DONATION_AMOUNTS } from '../../utils/constants'

/**
 * BottomDonation — Quick donation strip above footer
 *
 * Future: form → POST /api/donations → Razorpay payment modal
 */
export default function BottomDonation() {
  const {
    selectedAmount,
    customAmount,
    isCustom,
    handleAmountSelect,
    handleCustomInput,
    handleCustomFocus,
    handleDonate,
    finalAmount,
  } = useDonation(500)

  return (
    <section
      id="bottom-donation-strip"
      style={{
        padding: '56px 0',
        background: 'linear-gradient(135deg, #FBF4E6 0%, #F5E6C8 50%, #FBF4E6 100%)',
        borderTop: '1px solid rgba(200,150,30,0.2)',
        position: 'relative',
      }}
    >
      <div style={{ maxWidth: '900px', margin: '0 auto', padding: '0 48px', boxSizing: 'border-box' }}>

        {/* Title */}
        <motion.div
          style={{ textAlign: 'center', marginBottom: '28px' }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '6px' }}>
            <div style={{ height: '1px', width: '56px', background: 'linear-gradient(90deg, transparent, rgba(200,150,30,0.6))' }} />
            <span style={{ color: '#C8961E', fontSize: '14px' }}>&#9670;</span>
            <h2 style={{
              fontFamily: 'var(--font-subheading)',
              fontSize: '1.1rem',
              fontWeight: 700,
              color: 'var(--text-primary)',
              margin: 0,
            }}>
              Help Support the Temple
            </h2>
            <span style={{ color: '#C8961E', fontSize: '14px' }}>&#9670;</span>
            <div style={{ height: '1px', width: '56px', background: 'linear-gradient(90deg, rgba(200,150,30,0.6), transparent)' }} />
          </div>
          <p style={{
            fontFamily: 'var(--font-subheading)',
            fontSize: '0.9rem',
            fontWeight: 600,
            color: 'var(--temple-gold-dark)',
            margin: 0,
          }}>
            Help Support the Temple and Its Activities
          </p>
        </motion.div>

        {/* Donation row */}
        <motion.div
          style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '12px', marginBottom: '20px' }}
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          {[100, 500, 1000].map((amount) => (
            <AmountChip
              key={amount}
              amount={amount}
              isSelected={selectedAmount === amount && !isCustom}
              onClick={() => handleAmountSelect(amount)}
            />
          ))}

          {/* Custom input */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <span style={{ fontFamily: 'var(--font-subheading)', color: 'var(--text-primary)', fontWeight: 700 }}>₹</span>
            <input
              id="bottom-custom-donation-input"
              type="number"
              placeholder="Enter amount"
              value={customAmount}
              onChange={handleCustomInput}
              onFocus={handleCustomFocus}
              style={{
                padding: '8px 16px',
                borderRadius: '6px',
                fontSize: '0.875rem',
                fontWeight: 600,
                outline: 'none',
                textAlign: 'center',
                border: '1.5px solid rgba(200,150,30,0.4)',
                background: 'rgba(245,230,200,0.6)',
                fontFamily: 'var(--font-subheading)',
                color: 'var(--text-primary)',
                width: '130px',
              }}
            />
          </div>

          <DonateButton
            label="Donate Now"
            size="md"
            variant="amber"
            id="bottom-donate-btn"
            onClick={handleDonate}
          />
        </motion.div>

        {/* Tax disclaimer */}
        <motion.p
          style={{
            textAlign: 'center',
            fontSize: '0.78rem',
            fontFamily: 'var(--font-body)',
            color: 'var(--text-muted)',
            lineHeight: 1.6,
            maxWidth: '540px',
            margin: '0 auto 24px',
          }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          Donations to Sri Manakula Vinayagar Devasthanam are eligible for income tax deduction under Section 80G of the Income Tax Act, 1961. An official receipt will be issued upon successful payment.
        </motion.p>

        {/* Payment logos */}
        <motion.div
          style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: '12px' }}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          {[
            { label: 'Razorpay', color: '#528FF0' },
            { label: 'VISA', color: '#1A56DB', style: { fontStyle: 'italic', fontWeight: 900, fontSize: '0.9rem', fontFamily: 'var(--font-heading)' } },
            { label: 'UPI', color: '#5E35B1' },
          ].map(({ label, color, style = {} }) => (
            <div key={label} style={{ padding: '6px 14px', borderRadius: '6px', background: 'rgba(255,255,255,0.7)', border: '1px solid rgba(200,150,30,0.15)' }}>
              <span style={{ fontFamily: 'var(--font-subheading)', color, fontSize: '0.8rem', fontWeight: 700, ...style }}>{label}</span>
            </div>
          ))}
          {/* Mastercard */}
          <div style={{ padding: '6px 10px', borderRadius: '6px', background: 'rgba(255,255,255,0.7)', border: '1px solid rgba(200,150,30,0.15)', display: 'flex', alignItems: 'center', gap: '2px' }}>
            <div style={{ width: '18px', height: '18px', borderRadius: '50%', background: '#EB001B' }} />
            <div style={{ width: '18px', height: '18px', borderRadius: '50%', background: '#F79E1B', marginLeft: '-8px', opacity: 0.88 }} />
          </div>
        </motion.div>
      </div>
    </section>
  )
}
