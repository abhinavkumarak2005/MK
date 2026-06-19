import { useState, useEffect } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Menu,
  X,
} from 'lucide-react'

// Inline SVG brand icons
const FacebookIcon = ({ size = 14, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
)
const InstagramIcon = ({ size = 14, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
)
const YoutubeIcon = ({ size = 14, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" />
  </svg>
)
import { NAV_LINKS, CONTACT_INFO } from '../../utils/constants'
import DonateButton from '../ui/DonateButton'

/**
 * Navbar — Site-wide header component
 *
 * Sections:
 * 1. Top contact strip (dark green) — phone, email, address, social icons
 * 2. Main navbar (cream) — logo, nav links, Donate Now CTA
 *
 * Features:
 * - Sticky on scroll with subtle shadow
 * - Mobile hamburger menu with full-screen overlay
 * - Active route highlighting
 */
export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  // Sticky navbar on scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Close mobile menu on resize
  useEffect(() => {
    const handleResize = () => { if (window.innerWidth >= 1024) setMobileOpen(false) }
    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50`}
        style={{
          boxShadow: scrolled ? '0 1px 12px rgba(61,43,31,0.12)' : 'none',
          transition: 'box-shadow 0.3s ease',
        }}
      >
        {/* ─────────────────────────────────────────────────
            TOP CONTACT STRIP
        ───────────────────────────────────────────────── */}
        <div
          className="hidden md:block"
          style={{ background: '#1E3219' }}
        >
          <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '8px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', boxSizing: 'border-box' }}>
            {/* Left: contact info */}
            <div className="flex items-center gap-5">
              <a
                href={`tel:${CONTACT_INFO.phone}`}
                className="flex items-center gap-1.5 text-xs hover:opacity-80 transition-opacity"
                style={{ color: '#E8D0A0', textDecoration: 'none' }}
              >
                <Phone size={12} color="#C8961E" />
                {CONTACT_INFO.phone}
              </a>
              <div className="w-px h-3 opacity-25" style={{ background: '#C8961E' }} />
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="flex items-center gap-1.5 text-xs hover:opacity-80 transition-opacity"
                style={{ color: '#E8D0A0', textDecoration: 'none' }}
              >
                <Mail size={12} color="#C8961E" />
                {CONTACT_INFO.email}
              </a>
              <div className="w-px h-3 opacity-25 hidden lg:block" style={{ background: '#C8961E' }} />
              <div className="items-center gap-1.5 text-xs hidden lg:flex" style={{ color: '#E8D0A0' }}>
                <MapPin size={12} color="#C8961E" />
                {CONTACT_INFO.address}
              </div>
            </div>

            {/* Right: timings + nav shortcuts + socials */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1.5 text-xs" style={{ color: '#E8D0A0' }}>
                <Clock size={12} color="#C8961E" />
                <span>Timings</span>
              </div>
              <div className="w-px h-3 opacity-25" style={{ background: '#C8961E' }} />
              <nav className="flex items-center gap-3">
                {['Events', 'Gallery', 'Contact Us'].map((item) => (
                  <Link
                    key={item}
                    to={item === 'Contact Us' ? '/contact' : `/${item.toLowerCase()}`}
                    className="text-xs hover:opacity-80 transition-opacity"
                    style={{ color: '#E8D0A0', textDecoration: 'none' }}
                  >
                    {item}
                  </Link>
                ))}
              </nav>
              <div className="w-px h-3 opacity-25" style={{ background: '#C8961E' }} />
              {/* Social icons */}
              <div className="flex items-center gap-2">
                <a href={CONTACT_INFO.social.facebook} target="_blank" rel="noopener noreferrer"
                  className="hover:opacity-80 transition-opacity">
                  <FacebookIcon size={14} color="#E8D0A0" />
                </a>
                <a href={CONTACT_INFO.social.instagram} target="_blank" rel="noopener noreferrer"
                  className="hover:opacity-80 transition-opacity">
                  <InstagramIcon size={14} color="#E8D0A0" />
                </a>
                <a href={CONTACT_INFO.social.youtube} target="_blank" rel="noopener noreferrer"
                  className="hover:opacity-80 transition-opacity">
                  <YoutubeIcon size={14} color="#E8D0A0" />
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* ─────────────────────────────────────────────────
            MAIN NAVBAR
        ───────────────────────────────────────────────── */}
        <nav
          style={{
            background: 'rgba(254, 250, 240, 0.98)',
            backdropFilter: scrolled ? 'blur(8px)' : 'none',
            borderBottom: '1px solid rgba(200, 150, 30, 0.15)',
          }}
        >
          <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '12px 32px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '24px', boxSizing: 'border-box' }}>
            {/* Logo + Temple Name */}
            <Link to="/" className="flex items-center gap-3 shrink-0" style={{ textDecoration: 'none' }}>
              <div
                className="flex items-center justify-center rounded-lg"
                style={{
                  width: 42,
                  height: 42,
                  background: '#2D4A27',
                  border: '1.5px solid rgba(200, 150, 30, 0.35)',
                }}
              >
                <svg width="26" height="26" viewBox="0 0 40 40">
                  <ellipse cx="20" cy="24" rx="12" ry="10" fill="#E8B84B" />
                  <circle cx="20" cy="14" r="9" fill="#E8B84B" />
                  <ellipse cx="10" cy="16" rx="6" ry="8" fill="#D4A030" />
                  <ellipse cx="30" cy="16" rx="6" ry="8" fill="#D4A030" />
                  <ellipse cx="10" cy="16" rx="4" ry="5.5" fill="#E8B84B" />
                  <ellipse cx="30" cy="16" rx="4" ry="5.5" fill="#E8B84B" />
                  <path d="M18,22 Q12,28 14,36 Q16,38 17,36 Q15,30 20,24Z" fill="#D4A030" />
                  <circle cx="16" cy="13" r="2" fill="#1E3219" />
                  <circle cx="24" cy="13" r="2" fill="#1E3219" />
                  <circle cx="16.7" cy="12.3" r="0.7" fill="white" />
                  <circle cx="24.7" cy="12.3" r="0.7" fill="white" />
                  <path d="M16,8 L20,4 L24,8" fill="none" stroke="#C8961E" strokeWidth="1.5" />
                  <circle cx="20" cy="4" r="1.5" fill="#C8961E" />
                  <ellipse cx="20" cy="11" rx="2" ry="1.2" fill="#C8961E" opacity="0.8" />
                </svg>
              </div>
              <div className="flex flex-col">
                <span
                  className="leading-tight"
                  style={{
                    fontFamily: 'var(--font-subheading)',
                    fontSize: '1.02rem',
                    fontWeight: 700,
                    color: 'var(--forest-green)',
                    letterSpacing: '0.01em',
                    lineHeight: 1.2,
                  }}
                >
                  Sri Manakula
                </span>
                <span
                  style={{
                    fontFamily: 'var(--font-subheading)',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                    color: 'var(--temple-gold-dark)',
                    letterSpacing: '0.02em',
                    lineHeight: 1.2,
                  }}
                >
                  Vinayagar Devasthanam
                </span>
              </div>
            </Link>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  id={`nav-${link.label.toLowerCase().replace(/\s+/g, '-')}`}
                  className={({ isActive }) => `nav-link px-3 py-1.5 rounded ${isActive ? 'active' : ''}`}
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            {/* Desktop Donate Button */}
            <div className="hidden lg:block shrink-0">
              <DonateButton
                label="Donate Now"
                size="md"
                variant="amber"
                id="nav-donate-btn"
              />
            </div>

            {/* Mobile hamburger */}
            <button
              id="mobile-menu-toggle"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 rounded-lg transition-colors"
              style={{ color: 'var(--forest-green)', background: 'transparent', border: 'none', cursor: 'pointer' }}
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>
      </header>

      {/* ─────────────────────────────────────────────────
          MOBILE MENU OVERLAY
      ───────────────────────────────────────────────── */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-menu-overlay z-[998]"
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ duration: 0.28, ease: [0.4, 0, 0.2, 1] }}
          >
            {/* Close button */}
            <div className="flex justify-between items-center mb-10">
              <div className="flex items-center gap-2">
                <span style={{ fontFamily: 'var(--font-subheading)', color: '#E8D0A0', fontSize: '0.9rem' }}>
                  Sri Manakula Vinayagar
                </span>
              </div>
              <button
                onClick={() => setMobileOpen(false)}
                style={{ background: 'none', border: 'none', color: '#E8D0A0', cursor: 'pointer' }}
              >
                <X size={24} />
              </button>
            </div>

            {/* Mobile nav links */}
            <nav className="flex flex-col gap-2 flex-1">
              {NAV_LINKS.map((link) => (
                <NavLink
                  key={link.path}
                  to={link.path}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3 px-4 rounded-lg text-lg font-semibold"
                  style={({ isActive }) => ({
                    fontFamily: 'var(--font-subheading)',
                    color: isActive ? '#E8B84B' : '#E8D0A0',
                    background: isActive ? 'rgba(200, 150, 30, 0.12)' : 'transparent',
                    textDecoration: 'none',
                    borderLeft: isActive ? '3px solid #C8961E' : '3px solid transparent',
                  })}
                >
                  {link.label}
                </NavLink>
              ))}
            </nav>

            {/* Mobile donate button */}
            <div className="mt-8">
              <DonateButton
                label="Donate Now"
                size="lg"
                variant="amber"
                id="mobile-donate-btn"
                className="w-full text-center"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Navbar spacer */}
      <div style={{ height: '108px' }} className="hidden md:block" />
      <div style={{ height: '60px' }} className="md:hidden" />
    </>
  )
}
