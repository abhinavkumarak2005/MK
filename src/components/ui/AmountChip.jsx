import { motion } from 'framer-motion'

/**
 * AmountChip — Donation amount selector pill chip
 *
 * Props:
 *   - amount: number (e.g. 500)
 *   - isSelected: boolean
 *   - onClick: () => void
 *   - label: optional override label (for 'Other')
 */
export default function AmountChip({ amount, isSelected, onClick, label }) {
  const displayLabel = label || `₹${amount.toLocaleString('en-IN')}`

  return (
    <motion.button
      id={`amount-chip-${amount}`}
      onClick={onClick}
      whileHover={{ scale: 1.06, y: -2 }}
      whileTap={{ scale: 0.95 }}
      className="amount-chip"
      style={{
        background: isSelected
          ? 'linear-gradient(135deg, #C8961E 0%, #E8B84B 100%)'
          : 'rgba(245, 230, 200, 0.6)',
        borderColor: isSelected ? '#C8961E' : 'rgba(200, 150, 30, 0.35)',
        color: isSelected ? 'white' : 'var(--text-primary)',
        boxShadow: isSelected
          ? '0 4px 15px rgba(200, 150, 30, 0.4)'
          : 'none',
        fontWeight: isSelected ? 700 : 600,
        transition: 'all 0.2s ease',
      }}
    >
      {displayLabel}
    </motion.button>
  )
}
