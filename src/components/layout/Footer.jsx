import { Link } from 'react-router-dom'
import {
  Phone,
  Mail,
  MapPin,
  Send,
} from 'lucide-react'

// Inline SVG brand icons
const FacebookIcon = ({ size = 15, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
)
const InstagramIcon = ({ size = 15, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
)
const YoutubeIcon = ({ size = 15, color = 'currentColor' }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={color}>
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.95-1.96C18.88 4 12 4 12 4s-6.88 0-8.59.46a2.78 2.78 0 0 0-1.95 1.96A29 29 0 0 0 1 12a29 29 0 0 0 .46 5.58A2.78 2.78 0 0 0 3.41 19.6C5.12 20 12 20 12 20s6.88 0 8.59-.46a2.78 2.78 0 0 0 1.95-1.95A29 29 0 0 0 23 12a29 29 0 0 0-.46-5.58z" />
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" fill="white" />
  </svg>
)
import OrnamentDivider from '../ui/OrnamentDivider'
import { FOOTER_LINKS, CONTACT_INFO } from '../../utils/constants'

/**
 * Footer — Site-wide footer component
 *
 * Layout (4 columns):
 * 1. Temple identity — logo, description, address, social icons
 * 2. Quick Links — main nav shortcuts
 * 3. Services — temple service links
 * 4. Information + Newsletter — misc links + email subscribe
 *
 * Bottom bar: copyright + privacy + terms
 */
export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="relative" style={{ background: '#1A2D17' }}>
      {/* Gold top border */}
      <div className="h-px w-full" style={{ background: 'linear-gradient(90deg, transparent, rgba(200,150,30,0.6) 40%, rgba(200,150,30,0.6) 60%, transparent)' }} />

      {/* Main footer content */}
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '56px 48px', boxSizing: 'border-box' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1.5fr', gap: '40px' }}>

          {/* ── Column 1: Temple Identity (2 col span) ── */}
          <div className="lg:col-span-2">
            {/* Logo row */}
            <div className="flex items-center gap-3 mb-5">
              <div
                className="flex items-center justify-center rounded-lg shrink-0"
                style={{
                  width: 46,
                  height: 46,
                  background: '#2D4A27',
                  border: '1.5px solid rgba(200, 150, 30, 0.35)',
                }}
              >
                <svg width="30" height="30" viewBox="0 0 40 40">
                  <ellipse cx="20" cy="24" rx="12" ry="10" fill="#E8B84B" />
                  <circle cx="20" cy="14" r="9" fill="#E8B84B" />
                  <ellipse cx="10" cy="16" rx="6" ry="8" fill="#D4A030" />
                  <ellipse cx="30" cy="16" rx="6" ry="8" fill="#D4A030" />
                  <ellipse cx="10" cy="16" rx="4" ry="5.5" fill="#E8B84B" />
                  <ellipse cx="30" cy="16" rx="4" ry="5.5" fill="#E8B84B" />
                  <path d="M18,22 Q12,28 14,36 Q16,38 17,36 Q15,30 20,24Z" fill="#D4A030" />
                  <circle cx="16" cy="13" r="2" fill="#1E3219" />
                  <circle cx="24" cy="13" r="2" fill="#1E3219" />
                  <ellipse cx="20" cy="11" rx="2" ry="1.2" fill="#C8961E" opacity="0.8" />
                </svg>
              </div>
              <div>
                <div style={{ fontFamily: 'var(--font-subheading)', fontSize: '0.98rem', fontWeight: 700, color: '#E8D0A0', lineHeight: 1.2 }}>
                  Sri Manakula Vinayagar
                </div>
                <div style={{ fontFamily: 'var(--font-subheading)', fontSize: '0.75rem', color: '#C8961E', lineHeight: 1.3 }}>
                  Devasthanam
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="text-sm leading-relaxed mb-6"
              style={{ fontFamily: 'var(--font-italic)', color: 'rgba(230, 210, 170, 0.75)', fontStyle: 'italic', lineHeight: 1.8 }}>
              Sri Manakula Vinayagar Devasthanam is one of the most ancient temples devoted to Sri Ganesha in Pondicherry, India.
            </p>

            {/* Contact info */}
            <div className="flex flex-col gap-2.5 mb-6 text-sm">
              <div className="flex items-center gap-2" style={{ color: 'rgba(230, 210, 170, 0.7)' }}>
                <Phone size={13} color="#C8961E" />
                <span>{CONTACT_INFO.phone}</span>
              </div>
              <div className="flex items-center gap-2" style={{ color: 'rgba(230, 210, 170, 0.7)' }}>
                <Mail size={13} color="#C8961E" />
                <span>{CONTACT_INFO.email}</span>
              </div>
              <div className="flex items-start gap-2" style={{ color: 'rgba(230, 210, 170, 0.7)' }}>
                <MapPin size={13} color="#C8961E" className="mt-0.5 shrink-0" />
                <span>{CONTACT_INFO.address}</span>
              </div>
            </div>

            {/* Social icons */}
            <div className="flex gap-2.5 items-center">
              <span className="text-xs mr-1" style={{ color: 'rgba(230, 210, 170, 0.5)', fontFamily: 'var(--font-body)' }}>Follow Us</span>
              {[
                { Icon: FacebookIcon, href: CONTACT_INFO.social.facebook, id: 'footer-fb' },
                { Icon: InstagramIcon, href: CONTACT_INFO.social.instagram, id: 'footer-ig' },
                { Icon: YoutubeIcon, href: CONTACT_INFO.social.youtube, id: 'footer-yt' },
              ].map(({ Icon, href, id }) => (
                <a
                  key={id}
                  id={id}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center rounded"
                  style={{
                    width: 32,
                    height: 32,
                    background: 'rgba(200, 150, 30, 0.12)',
                    border: '1px solid rgba(200, 150, 30, 0.2)',
                    transition: 'background 0.2s ease',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(200,150,30,0.25)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(200,150,30,0.12)'}
                >
                  <Icon size={14} color="#C8961E" />
                </a>
              ))}
            </div>
          </div>

          {/* ── Column 2: Quick Links ── */}
          <FooterColumn
            title="Quick Links"
            links={FOOTER_LINKS.quickLinks}
          />

          {/* ── Column 3: Services ── */}
          <FooterColumn
            title="Services"
            links={FOOTER_LINKS.services}
          />

          {/* ── Column 4: Information + Newsletter ── */}
          <div>
            <h3
              className="text-xs font-bold uppercase tracking-wider mb-5"
              style={{ fontFamily: 'var(--font-subheading)', color: '#C8961E', letterSpacing: '0.1em' }}
            >
              Information
            </h3>
            <ul className="flex flex-col gap-2 mb-8">
              {FOOTER_LINKS.information.map((link) => (
                <li key={`${link.label}-${link.path}`}>
                  <Link
                    to={link.path}
                    className="text-sm hover:opacity-100 transition-opacity flex items-center gap-1.5"
                    style={{ color: 'rgba(230, 210, 170, 0.65)', textDecoration: 'none', fontFamily: 'var(--font-body)' }}
                    onMouseEnter={e => { e.currentTarget.style.color = '#E8D0A0' }}
                    onMouseLeave={e => { e.currentTarget.style.color = 'rgba(230, 210, 170, 0.65)' }}
                  >
                    <span style={{ color: 'rgba(200,150,30,0.6)', fontSize: '8px' }}>&#9670;</span>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Newsletter */}
            <div>
              <h3
                className="text-xs font-bold uppercase tracking-wider mb-3"
                style={{ fontFamily: 'var(--font-subheading)', color: '#C8961E', letterSpacing: '0.1em' }}
              >
                Newsletter
              </h3>
              <p className="text-xs mb-3" style={{ color: 'rgba(230, 210, 170, 0.55)', lineHeight: 1.6 }}>
                Subscribe for the latest updates and temple news.
              </p>
              {/* Future: POST /api/newsletter */}
              <form
                id="newsletter-form"
                onSubmit={(e) => {
                  e.preventDefault()
                  // TODO: POST /api/newsletter when backend is ready
                  console.log('Newsletter subscription placeholder')
                }}
                className="flex"
              >
                <input
                  id="newsletter-email"
                  type="email"
                  placeholder="Enter your email"
                  required
                  className="newsletter-input"
                />
                <button
                  type="submit"
                  id="newsletter-subscribe-btn"
                  className="flex items-center gap-1.5 px-4 py-2 text-xs font-semibold"
                  style={{
                    background: '#C8961E',
                    color: 'white',
                    border: 'none',
                    borderRadius: '0 6px 6px 0',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-subheading)',
                    whiteSpace: 'nowrap',
                    transition: 'background 0.2s ease',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = '#9A6F0A'}
                  onMouseLeave={e => e.currentTarget.style.background = '#C8961E'}
                >
                  <Send size={12} />
                  Subscribe
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Payment logos */}
        <div className="mt-10 pt-8" style={{ borderTop: '1px solid rgba(200, 150, 30, 0.1)' }}>
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-xs" style={{ color: 'rgba(230, 210, 170, 0.4)', fontFamily: 'var(--font-body)' }}>
              Secure payments powered by:
            </p>
            <div className="flex items-center gap-3">
              {/* Razorpay */}
              <div className="px-3 py-1.5 rounded" style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <span style={{ fontFamily: 'var(--font-subheading)', color: '#E8D0A0', fontSize: '0.7rem', fontWeight: 700 }}>Razorpay</span>
              </div>
              {/* Visa */}
              <div className="px-3 py-1.5 rounded" style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <span style={{ fontFamily: 'var(--font-heading)', color: '#1A56DB', fontSize: '0.75rem', fontWeight: 700, fontStyle: 'italic' }}>VISA</span>
              </div>
              {/* Mastercard */}
              <div className="flex items-center gap-1 px-3 py-1.5 rounded" style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <div className="w-4 h-4 rounded-full" style={{ background: '#EB001B', opacity: 0.85 }} />
                <div className="w-4 h-4 rounded-full -ml-2" style={{ background: '#F79E1B', opacity: 0.85 }} />
              </div>
              {/* UPI */}
              <div className="px-3 py-1.5 rounded" style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.08)' }}>
                <span style={{ fontFamily: 'var(--font-subheading)', color: '#E8D0A0', fontSize: '0.7rem', fontWeight: 700 }}>UPI</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div style={{ borderTop: '1px solid rgba(200, 150, 30, 0.1)', background: 'rgba(0,0,0,0.2)' }}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '14px 48px', display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: '12px', boxSizing: 'border-box' }}>
          <p className="text-xs text-center" style={{ color: 'rgba(230, 210, 170, 0.45)', fontFamily: 'var(--font-body)' }}>
            &copy; {currentYear} Sri Manakula Vinayagar Devasthanam. All Rights Reserved.
          </p>
          <div className="flex items-center gap-4">
            <Link to="/privacy" className="text-xs hover:opacity-100 transition-opacity"
              style={{ color: 'rgba(230, 210, 170, 0.45)', textDecoration: 'none' }}>
              Privacy Policy
            </Link>
            <div className="w-px h-3 opacity-25" style={{ background: '#C8961E' }} />
            <Link to="/terms" className="text-xs hover:opacity-100 transition-opacity"
              style={{ color: 'rgba(230, 210, 170, 0.45)', textDecoration: 'none' }}>
              Terms &amp; Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}

// Internal footer column component
function FooterColumn({ title, links }) {
  return (
    <div>
      <h3
        className="text-xs font-bold uppercase tracking-wider mb-5"
        style={{ fontFamily: 'var(--font-subheading)', color: '#C8961E', letterSpacing: '0.1em' }}
      >
        {title}
      </h3>
      <ul className="flex flex-col gap-2.5">
        {links.map((link) => (
          <li key={`${link.path}-${link.label}`}>
            <Link
              to={link.path}
              className="text-sm transition-colors flex items-center gap-1.5"
              style={{ color: 'rgba(230, 210, 170, 0.65)', textDecoration: 'none', fontFamily: 'var(--font-body)' }}
              onMouseEnter={e => { e.currentTarget.style.color = '#E8D0A0' }}
              onMouseLeave={e => { e.currentTarget.style.color = 'rgba(230, 210, 170, 0.65)' }}
            >
              <span style={{ color: 'rgba(200,150,30,0.6)', fontSize: '8px' }}>&#9670;</span>
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}
