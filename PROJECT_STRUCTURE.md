# PROJECT STRUCTURE — Sri Manakula Vinayagar Devasthanam Website

> **If you read this file thoroughly, you will understand this entire project 200%.**
> Every folder, file, component, animation, and future integration point is documented here.

---

## Table of Contents

1. [Project Vision](#project-vision)
2. [Tech Stack](#tech-stack)
3. [Complete Folder Structure](#complete-folder-structure)
4. [Folder-by-Folder Explanation](#folder-by-folder-explanation)
5. [Major File Explanations](#major-file-explanations)
6. [Reusable UI Component Strategy](#reusable-ui-component-strategy)
7. [Animation Architecture](#animation-architecture)
8. [API Placeholder Strategy](#api-placeholder-strategy)
9. [Future Backend Integration Points](#future-backend-integration-points)
10. [Design System & Color Palette](#design-system--color-palette)
11. [Performance Considerations](#performance-considerations)

---

## Project Vision

This is the **frontend UI** of the official website for **Sri Manakula Vinayagar Devasthanam**, a historic temple in Pondicherry, India. The website must:

- Feel **sacred, warm, premium, and immersive**
- Replicate the visual identity of the provided reference design
- Be **spiritually atmospheric** with tasteful animations
- Be **fully responsive** (mobile, tablet, desktop)
- Have a **clean architecture** that allows seamless backend integration later
- Be **UI-only** — no backend, no auth, no payments (yet)

---

## Tech Stack

| Technology | Version | Purpose |
|------------|---------|---------|
| React | 18.x | UI component library |
| Vite | 6.x | Build tool & dev server |
| TailwindCSS | 4.x (via @tailwindcss/vite) | Utility-first styling |
| Framer Motion | 11.x | Smooth animations & page transitions |
| React Router | 7.x | Client-side routing |
| Lucide React | latest | Icon library (clean SVG icons) |
| CSS Variables | native | Design token system |

**NOT USED (intentional):** Firebase, Supabase, Prisma, Stripe, FastAPI, GraphQL, Redux, Zustand (not needed for UI-only)

---

## Complete Folder Structure

```
MK/
│
├── public/                         # Static public assets (served as-is)
│   ├── assets/
│   │   └── images/                 # AI-generated temple images
│   │       ├── ganesha_hero.png    # Hero section Ganesha deity illustration
│   │       ├── hundi_pot.png       # Stone Hundi (donation vessel)
│   │       ├── golden_pot.png      # Golden brass offering pot
│   │       ├── svc_abishekam.png   # Moolavar Abishekam service card
│   │       ├── svc_homam.png       # Homam fire ritual service card
│   │       ├── svc_chariot.png     # Chariot Procession service card
│   │       ├── svc_prasadam.png    # Prasadam Offering service card
│   │       ├── svc_kalyanam.png    # Thirukalyanam service card
│   │       └── svc_thonnai.png     # Thonnai Prasadam service card
│   └── favicon.ico
│
├── src/                            # All React source code
│   │
│   ├── api/                        # ⚠️ API PLACEHOLDER LAYER (UI ONLY - FUTURE BACKEND)
│   │   └── config.js               # All API endpoint constants for future FastAPI
│   │
│   ├── assets/                     # Assets that go through Vite's build pipeline
│   │   └── (SVG ornaments, etc.)
│   │
│   ├── components/                 # ALL reusable React components
│   │   │
│   │   ├── layout/                 # Site-wide layout components
│   │   │   ├── Navbar.jsx          # Header: top strip + main nav + donate CTA
│   │   │   └── Footer.jsx          # Footer: 4-column layout + newsletter
│   │   │
│   │   ├── ui/                     # Reusable atomic UI components
│   │   │   ├── OrnamentDivider.jsx # Decorative SVG temple ornament dividers
│   │   │   ├── TempleCard.jsx      # Generic parchment-styled card component
│   │   │   ├── ServiceCard.jsx     # Temple service card (with image + Book Now)
│   │   │   ├── EventCard.jsx       # Upcoming events card (scroll/parchment style)
│   │   │   ├── DonateButton.jsx    # Reusable animated donate CTA button
│   │   │   ├── AmountChip.jsx      # Donation amount selector chip
│   │   │   ├── ScrollReveal.jsx    # Framer Motion scroll-triggered reveal wrapper
│   │   │   ├── FloatingDiya.jsx    # Animated floating oil lamp (diya) decoration
│   │   │   ├── SacredParticles.jsx # Subtle ambient sacred particle effect
│   │   │   └── PagePlaceholder.jsx # Placeholder for non-homepage pages
│   │   │
│   │   └── sections/               # Homepage section components (80% effort here)
│   │       ├── Hero.jsx            # Hero: Ganesha + heading + CTAs + atmosphere
│   │       ├── DonationSection.jsx # e-Hundi donation UI (main donation block)
│   │       ├── ServicesSection.jsx # 2x3 grid of temple services
│   │       ├── EventsSection.jsx   # Upcoming events (scroll parchment aesthetic)
│   │       ├── BottomDonation.jsx  # Quick donate strip above footer
│   │       └── TrustBadges.jsx     # Trust indicators (Secure, Instant, etc.)
│   │
│   ├── pages/                      # Route-level page components (one per route)
│   │   ├── Home.jsx                # Homepage — assembles all sections
│   │   ├── AboutUs.jsx             # About Us placeholder page
│   │   ├── History.jsx             # History placeholder page
│   │   ├── Sevas.jsx               # Sevas placeholder page
│   │   ├── BookPooja.jsx           # Book Pooja placeholder page
│   │   ├── Donations.jsx           # Donations placeholder page
│   │   ├── Gallery.jsx             # Gallery placeholder page
│   │   ├── Blog.jsx                # Blog placeholder page
│   │   └── Contact.jsx             # Contact placeholder page
│   │
│   ├── hooks/                      # Custom React hooks
│   │   ├── useScrollReveal.js      # IntersectionObserver hook for scroll animations
│   │   └── useDonation.js          # UI state hook for donation amount selection
│   │
│   ├── utils/                      # Utility helpers and constants
│   │   ├── constants.js            # Static data: nav links, services, events, etc.
│   │   └── animations.js           # Framer Motion variant presets
│   │
│   ├── styles/                     # Global CSS (non-Tailwind styles)
│   │   └── globals.css             # CSS variables, fonts, base resets, ornament keyframes
│   │
│   ├── App.jsx                     # Root component: Router + Layout + Routes
│   └── main.jsx                    # React entry point
│
├── backend/                        # ⚠️ INTENTIONALLY EMPTY — Future FastAPI integration
│   └── README.md                   # Documents what goes here later
│
├── PROJECT_STRUCTURE.md            # This file — complete project documentation
├── tailwind.config.js              # TailwindCSS config (NOT USED in v4 — config in CSS)
├── vite.config.js                  # Vite build config with Tailwind plugin
├── package.json                    # npm dependencies
└── index.html                      # HTML entry point (Vite)
```

---

## Folder-by-Folder Explanation

### `/public/assets/images/`

**Why it exists:**
Stores large visual assets like deity illustrations, ritual artwork, and temple imagery that need to be directly referenced by URL (not bundled by Vite).

**What files go inside:**
- AI-generated temple illustrations (Ganesha, Hundi pots, service artwork)
- Any photographs of the actual temple added later
- Event banners, festival images

**Future scalability:**
When a CMS/media storage backend (S3, Cloudinary, etc.) is connected, these local images will be replaced with CDN URLs stored in the database. The image `src` props are already abstracted through `constants.js` for easy swapping.

**How it helps backend integration:**
`constants.js` has `imageUrl` fields for each service/event. Replacing a local path with a CDN URL requires changing only that one config — no component changes.

---

### `/src/api/`

**Why it exists:**
Acts as the **API boundary layer** between UI and future backend. Even though no real API calls are made now, this folder documents every endpoint the UI will eventually consume.

**What files go inside:**
- `config.js` — All endpoint paths, base URLs, and API configuration constants

**Future scalability:**
When FastAPI backend is ready, each function in this folder becomes an actual `fetch()` or `axios` call. Components already import from this layer, so they need zero changes.

---

### `/src/components/layout/`

**Why it exists:**
Contains site-wide shell components that appear on every page — the Navbar and Footer. Separating them ensures any change to navigation or footer is applied globally without touching individual pages.

**What files go inside:**

#### `Navbar.jsx`
- Renders the top contact strip (phone, email, location)
- Main navigation with logo and links
- "Donate Now" CTA button
- Mobile hamburger menu
- Sticky behavior with scroll-dependent styling
- Future: will receive `isLoggedIn` prop for showing user dashboard link

#### `Footer.jsx`
- 4-column grid: Temple info, Quick Links, Services, Information
- Newsletter subscription UI (currently UI-only, will hook to `/api/newsletter` later)
- Payment logos (Razorpay, Visa, Mastercard, UPI)
- Copyright bar with Privacy Policy / Terms

---

### `/src/components/ui/`

**Why it exists:**
Houses every **atomic, reusable UI component** — pieces that can be composed anywhere in the app. Think of this as a temple-themed design system component library.

**What files go inside and why:**

| Component | Purpose | Reuse Points |
|-----------|---------|-------------|
| `OrnamentDivider.jsx` | Decorative SVG temple border/divider between sections | Between every major section |
| `ServiceCard.jsx` | Parchment-styled card for temple services (image + title + description + Book Now button) | ServicesSection, Sevas page |
| `EventCard.jsx` | Upcoming event display card with scroll/parchment look | EventsSection, dedicated Events page |
| `DonateButton.jsx` | Animated amber donate CTA button with hover glow | Navbar, Hero, DonationSection, BottomDonation |
| `AmountChip.jsx` | Clickable donation amount selector pill (₹100, ₹500...) | DonationSection, BottomDonation, Donations page |
| `ScrollReveal.jsx` | Framer Motion wrapper that triggers fade+slide on scroll | Wraps almost every section |
| `FloatingDiya.jsx` | CSS/Framer-animated floating oil lamp decoration | Hero, DonationSection |
| `SacredParticles.jsx` | Ambient subtle particle/glow dot animation | Hero section background |
| `PagePlaceholder.jsx` | Template placeholder for all non-homepage pages | All 8 non-home routes |

**Future scalability:**
Each component is self-contained with its own props interface, making it trivially easy to:
- Connect real data (replace hardcoded strings with API data)
- Add internationalization (i18n) for Tamil/Sanskrit text
- Extend with new functionality without breaking existing usage

---

### `/src/components/sections/`

**Why it exists:**
Homepage sections are large, complex UI blocks. Keeping them in separate files makes the `Home.jsx` page clean and readable — it just imports and assembles sections.

**What files go inside and why:**

#### `Hero.jsx`
- The most important section
- Left column: Sanskrit text badge, temple name heading, tagline, description, 2 CTA buttons
- Right column: Ganesha illustration with divine glow effects
- Animated floating diyas on sides
- Sacred ambient particle effect in background
- Parallax depth on scroll

#### `DonationSection.jsx`
- Full e-Hundi donation UI block
- Left: Stone Hundi pot illustration (animated subtle float)
- Center: Title, amount chip row, vine border decoration
- Right: Golden offering pot + "Make Your Offering" card + Donate Now button
- Bottom trust badges row
- Future: `onDonate(amount)` handler will call `/api/donations`

#### `ServicesSection.jsx`
- Section title with OrnamentDivider
- 2×3 responsive grid of ServiceCard components
- Hover animations: card lift + glow + scale
- Future: data fetched from `/api/sevas`

#### `EventsSection.jsx`
- Combined layout: EventCards on right, quick donate strip on left
- Scroll/parchment aesthetic for event cards
- Future: data fetched from `/api/events`

#### `BottomDonation.jsx`
- Quick donation strip just above footer
- Amount chips + custom input + Donate Now button
- Payment method logos
- Future: form submission to `/api/donations`

---

### `/src/pages/`

**Why it exists:**
One file per route. Pages are "dumb assemblers" — they import sections/components and compose them. This keeps routing logic clean and pages thin.

**What files go inside:**

- `Home.jsx` — Premium-quality page assembling all sections
- `AboutUs.jsx` through `Contact.jsx` — All use `PagePlaceholder.jsx` with appropriate title/description for now

**Future scalability:**
Each page will be fleshed out independently without touching any other page. Routes are already wired in `App.jsx`.

---

### `/src/hooks/`

**Why it exists:**
Custom hooks extract reusable stateful logic from components.

**What files go inside:**

#### `useScrollReveal.js`
Uses `IntersectionObserver` to detect when elements enter viewport. Components use this hook to trigger entrance animations.

#### `useDonation.js`
Manages the donation UI state:
- `selectedAmount` — which preset chip is selected
- `customAmount` — user's typed-in custom amount
- `handleAmountSelect(amount)` — selects a chip
- `handleCustomInput(e)` — manages custom input
- Future: `handleDonate()` will call `/api/donations`

---

### `/src/utils/`

**Why it exists:**
Centralizes all static data and reusable logic so components don't contain hardcoded data.

**What files go inside:**

#### `constants.js`
The **single source of truth** for all static content:
- `NAV_LINKS` — navigation items
- `SERVICES` — all 6 temple service definitions (title, description, image, price)
- `EVENTS` — upcoming events data
- `TRUST_BADGES` — donation trust indicators
- `DONATION_AMOUNTS` — preset donation chip values
- `FOOTER_LINKS` — all footer column links
- `CONTACT_INFO` — phone, email, address, timings

**Why this matters for backend integration:**
When FastAPI is ready, each of these arrays is simply replaced with the result of `useQuery('/api/sevas')` etc. The components themselves don't change — only the data source changes.

#### `animations.js`
Centralized **Framer Motion variant definitions**:
- `fadeInUp` — standard scroll reveal
- `staggerContainer` — parent for staggered children
- `cardHover` — card elevation on hover
- `sacredGlow` — pulsing glow effect
- `floatLoop` — continuous floating motion
- `slideInLeft` / `slideInRight` — directional reveals

---

### `/src/styles/globals.css`

**Why it exists:**
TailwindCSS utility classes handle most styling, but some things require custom CSS:
- CSS custom properties (design tokens/variables)
- Google Fonts import
- Body/root reset
- Custom keyframe animations (diya flame, vine growth, particle drift)
- Complex temple-pattern pseudo-elements
- Scrollbar styling

**CSS Variables defined:**
```css
--color-temple-gold: #C8961E
--color-saffron: #E8780A
--color-deep-maroon: #7B1F20
--color-forest-green: #2D4A27
--color-sandstone: #F5E6C8
--color-parchment: #FBF4E6
--color-warm-cream: #FEFAF0
--font-heading: 'Cinzel Decorative', serif  (temple heading font)
--font-body: 'Inter', sans-serif
--font-devanagari: 'Noto Sans Devanagari', sans-serif
```

---

### `/src/App.jsx`

**Purpose:**
The root component that wires everything together:
- Imports and renders `<Navbar />` (always visible)
- Sets up `<Routes>` with React Router
- Imports and renders `<Footer />` (always visible)
- Handles page transition animations between routes

**Why this architecture:**
Navbar and Footer are outside the `<Routes>` block, so they persist across page navigation without re-mounting.

---

### `/src/main.jsx`

**Purpose:**
React 18 entry point. Creates root, wraps App with `BrowserRouter`.

---

### `/backend/README.md`

**Why it exists:**
Documents the future FastAPI integration points clearly. The folder is intentionally empty — it exists as a structural placeholder to remind developers that backend belongs here.

---

## Reusable UI Component Strategy

### The "Temple Design System" Approach

Every UI element follows a consistent visual language:

1. **Parchment cards** — `bg-parchment border border-[#D4A853]/30 rounded-lg` with subtle shadow
2. **Gold accents** — `text-temple-gold` for headings and decorative text
3. **Maroon CTAs** — Primary action buttons use deep maroon → saffron gradient
4. **Amber donate buttons** — Special amber/gold gradient for all donate CTAs
5. **Vine/floral ornaments** — SVG decorations between sections
6. **Temple borders** — Subtle decorative borders using CSS patterns

### Component Props Design Philosophy

Every component accepts:
- **Data props** — `title`, `description`, `imageUrl`, `price` etc. (will come from API later)
- **Style props** — `className` for composition
- **Callback props** — `onClick`, `onBook`, `onDonate` etc. (will call API later)

Example: `<ServiceCard title="Moolavar Abishekam" image="/assets/images/svc_abishekam.png" onBook={() => navigate('/book-pooja')} />`

---

## Animation Architecture

All animations are organized into clear categories:

### 1. Scroll Reveal Animations
**File:** `ScrollReveal.jsx` component wrapping sections
**Library:** Framer Motion `useInView` + `animate`
**Pattern:** Elements start at `opacity: 0, y: 40` and animate to `opacity: 1, y: 0` when entering viewport
**Usage:** Wrap any section with `<ScrollReveal>...</ScrollReveal>`

### 2. Hover Microinteractions
**File:** Defined inline in each component using Framer Motion `whileHover`
**Examples:**
- Service cards: `whileHover={{ y: -8, boxShadow: '0 20px 40px rgba(200, 150, 30, 0.2)' }}`
- Donate button: `whileHover={{ scale: 1.05, filter: 'brightness(1.1)' }}`
- Nav links: CSS `::after` underline slide animation

### 3. Floating Elements
**File:** `FloatingDiya.jsx`
**Pattern:** CSS `@keyframes float` with `translateY` oscillation
**Usage:** Diyas float up and down with a soft glow pulse, positioned around hero/donation sections

### 4. Sacred Glow Effects
**File:** `SacredParticles.jsx` + CSS classes
**Pattern:** `@keyframes sacredPulse` expands and contracts a radial gradient glow
**Usage:** Behind Ganesha illustration in hero section, around donate button

### 5. Ambient Particles
**File:** `SacredParticles.jsx`
**Pattern:** Small SVG dots drifting upward with random timing and opacity
**Inspiration:** Incense smoke / divine energy particles

### 6. Parallax
**File:** Hero section
**Library:** Framer Motion `useScroll` + `useTransform`
**Pattern:** Ganesha illustration moves at a different rate from hero text on scroll

### 7. Page Transitions
**File:** `App.jsx` wrapping `<Routes>`
**Library:** Framer Motion `AnimatePresence`
**Pattern:** Pages fade out (opacity 0) and new page fades in with slight upward motion

### 8. Vine/Ornament Growth
**File:** `OrnamentDivider.jsx`
**Pattern:** SVG path `stroke-dashoffset` animated on scroll entry to "draw" the decorative vine

### 9. Stagger Animations
**File:** Service cards, event cards
**Pattern:** `staggerChildren: 0.1` in Framer Motion parent variant, children cascade in
**Effect:** Cards appear one by one in sequence, not all at once

### 10. Number Counter
**File:** Stats/trust section
**Pattern:** Framer Motion count animation from 0 to target on scroll reveal

---

## API Placeholder Strategy

The `/src/api/config.js` file documents every endpoint that will be needed:

```javascript
// ⚠️ UI ONLY — These are PLACEHOLDER endpoints for future FastAPI integration
// DO NOT call these — they don't exist yet

export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

export const API_ENDPOINTS = {
  // Donations
  DONATIONS: '/api/donations',
  DONATION_HISTORY: '/api/donations/history',

  // Temple Sevas & Poojas
  SEVAS: '/api/sevas',
  BOOK_SEVA: '/api/sevas/book',

  // Pooja Booking
  POOJAS: '/api/poojas',
  BOOK_POOJA: '/api/poojas/book',
  POOJA_SLOTS: '/api/poojas/slots',

  // Events
  EVENTS: '/api/events',
  EVENT_REGISTER: '/api/events/register',

  // Gallery
  GALLERY: '/api/gallery',
  GALLERY_ALBUMS: '/api/gallery/albums',

  // Blog/News
  BLOG_POSTS: '/api/blog',
  BLOG_POST: '/api/blog/:slug',

  // Contact
  CONTACT: '/api/contact',
  NEWSLETTER: '/api/newsletter',

  // Auth (future)
  AUTH_LOGIN: '/api/auth/login',
  AUTH_REGISTER: '/api/auth/register',
  AUTH_LOGOUT: '/api/auth/logout',
  AUTH_ME: '/api/auth/me',

  // Admin (future)
  ADMIN_DASHBOARD: '/api/admin/dashboard',
  ADMIN_SEVAS: '/api/admin/sevas',
  ADMIN_EVENTS: '/api/admin/events',
  ADMIN_DONATIONS: '/api/admin/donations',
  ADMIN_GALLERY: '/api/admin/gallery',
}
```

---

## Future Backend Integration Points

### 1. FastAPI Endpoints

| UI Component | Future API | Data Needed |
|-------------|-----------|-------------|
| `DonationSection.jsx` | `POST /api/donations` | `{ amount, name, phone, purpose }` |
| `ServicesSection.jsx` | `GET /api/sevas` | `[{ id, title, description, price, imageUrl }]` |
| `EventsSection.jsx` | `GET /api/events` | `[{ id, title, date, description, imageUrl }]` |
| `Footer.jsx` newsletter | `POST /api/newsletter` | `{ email }` |
| `BookPooja.jsx` | `POST /api/poojas/book` | `{ poojaId, date, slot, devotee }` |
| `Gallery.jsx` | `GET /api/gallery` | `[{ id, imageUrl, caption, album }]` |
| `Blog.jsx` | `GET /api/blog` | `[{ id, title, slug, excerpt, date }]` |
| `Contact.jsx` | `POST /api/contact` | `{ name, email, message }` |

### 2. Authentication (Future)

When user accounts are added:
- Login/Register modal (UI already has Donate button — will open auth modal if not logged in)
- `Navbar.jsx` will show User Avatar / Dashboard link when `isLoggedIn = true`
- Donation history accessible in user dashboard
- Pooja booking history

### 3. Payment Integration (Future)

When Razorpay is integrated:
- `DonationSection.jsx` already has a `Donate Now` button
- Replace `onClick={() => console.log('donate')}` with `onClick={() => initRazorpay(amount)}`
- `VITE_RAZORPAY_KEY_ID` goes in `.env`
- Backend creates Razorpay order, returns `order_id`, frontend opens payment modal

### 4. Admin Dashboard (Future)

Completely separate React app OR protected routes:
- `/admin` → AdminLayout
- Manage sevas, events, gallery, blog from UI
- View donations dashboard

### 5. CMS Integration (Future)

**Gallery CMS:** Admin uploads images → stored in S3 → URLs saved in DB → `GET /api/gallery` returns them
**Events CMS:** Admin creates events → stored in DB → `GET /api/events` returns them
**Blog CMS:** Admin writes posts → stored in DB → `GET /api/blog` returns them

All of this requires **zero component changes** — just replace the hardcoded `SERVICES`, `EVENTS` etc. arrays in `constants.js` with API fetch calls using `useQuery` or `useEffect`.

---

## Design System & Color Palette

### Colors

| Token | Hex | Usage |
|-------|-----|-------|
| `--temple-gold` | `#C8961E` | Headings, ornaments, highlights |
| `--saffron` | `#E8780A` | Accent, active states, CTA hover |
| `--deep-maroon` | `#7B1F20` | Primary buttons, borders |
| `--forest-green` | `#2D4A27` | Header strip, footer, nav accents |
| `--sandstone` | `#F5E6C8` | Card backgrounds, section fills |
| `--parchment` | `#FBF4E6` | Main body background |
| `--warm-cream` | `#FEFAF0` | Hero background, light fills |
| `--amber-donate` | `#D97706` | All donate CTA buttons |
| `--text-primary` | `#3D2B1F` | Main body text (warm dark brown) |
| `--text-muted` | `#7A5C3F` | Secondary text (warm medium brown) |

### Typography

| Role | Font | Weight |
|------|------|--------|
| Temple Name / Hero Title | Cinzel Decorative | 700 |
| Section Headings | Cinzel | 600 |
| Subheadings | Crimson Pro | 600 |
| Body Text | Inter | 400, 500 |
| Sanskrit Text | Noto Sans Devanagari | 400 |

### Spacing Rhythm

Section padding: `py-16 md:py-24`
Card padding: `p-6 md:p-8`
Grid gaps: `gap-6 md:gap-8`

---

## Performance Considerations

1. **Images:** All generated images are PNG but should be converted to WebP for production
2. **Animations:** All Framer Motion animations use `willChange: 'transform'` to leverage GPU
3. **Code splitting:** React Router lazy-loads non-home pages automatically
4. **Font loading:** Google Fonts loaded with `display=swap` to prevent FOIT
5. **Particles:** Sacred particle count is kept low (≤20) and uses CSS transforms only
6. **Intersection Observer:** `useScrollReveal` uses a single observer with `rootMargin` to reduce paint calls

---

*This document was written alongside the codebase and reflects the exact implementation. Last updated: June 2026.*
