/**
 * DonateButton — Reusable donate CTA button
 *
 * Used in: Navbar, Hero, DonationSection, BottomDonation
 *
 * Props:
 *   - label: button text (default 'Donate Now')
 *   - size: 'sm' | 'md' | 'lg' (default 'md')
 *   - onClick: handler (will call payment API in future)
 *   - variant: 'amber' | 'maroon' (default 'amber')
 *   - id: unique HTML id for accessibility/testing
 */
export default function DonateButton({
  label = 'Donate Now',
  size = 'md',
  onClick,
  variant = 'amber',
  id = 'donate-btn',
  className = '',
}) {
  const sizeStyles = {
    sm: { padding: '8px 20px', fontSize: '0.8rem' },
    md: { padding: '10px 26px', fontSize: '0.875rem' },
    lg: { padding: '13px 36px', fontSize: '1rem' },
  }

  const variantStyles = {
    amber: {
      background: '#D97706',
      color: 'white',
      hoverBackground: '#B45309',
    },
    maroon: {
      background: '#7B1F20',
      color: '#FEFAF0',
      hoverBackground: '#5A1315',
    },
  }

  const vs = variantStyles[variant] || variantStyles.amber
  const ss = sizeStyles[size] || sizeStyles.md

  return (
    <button
      id={id}
      onClick={onClick}
      className={className}
      style={{
        background: vs.background,
        color: vs.color,
        borderRadius: '6px',
        border: 'none',
        cursor: 'pointer',
        fontFamily: 'var(--font-subheading)',
        fontWeight: 700,
        letterSpacing: '0.05em',
        transition: 'background 0.2s ease, transform 0.15s ease',
        ...ss,
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background = vs.hoverBackground
        e.currentTarget.style.transform = 'translateY(-1px)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background = vs.background
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      {label}
    </button>
  )
}
