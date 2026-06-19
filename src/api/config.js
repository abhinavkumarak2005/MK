// ============================================================
// API CONFIGURATION — PLACEHOLDER LAYER
// Sri Manakula Vinayagar Devasthanam
//
// ⚠️  UI ONLY — These endpoints DO NOT exist yet.
// They are documented here for future FastAPI backend integration.
// When backend is ready, implement actual fetch/axios calls here.
// ============================================================

// Base URL — set via environment variable when backend is live
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

// ============================================================
// ENDPOINT CONSTANTS
// All API paths that the UI will eventually consume
// ============================================================

export const API_ENDPOINTS = {
  // -----------------------------------------------------------
  // DONATIONS (e-Hundi)
  // -----------------------------------------------------------
  // POST  /api/donations         — Submit a donation
  // GET   /api/donations/history — User's donation history (auth required)
  DONATIONS: '/api/donations',
  DONATION_HISTORY: '/api/donations/history',
  DONATION_RECEIPT: '/api/donations/receipt/:id',

  // -----------------------------------------------------------
  // SEVAS (Temple Services)
  // -----------------------------------------------------------
  // GET   /api/sevas             — List all available sevas
  // POST  /api/sevas/book        — Book a seva
  // GET   /api/sevas/:id         — Get seva details
  SEVAS: '/api/sevas',
  SEVA_DETAIL: '/api/sevas/:id',
  BOOK_SEVA: '/api/sevas/book',

  // -----------------------------------------------------------
  // POOJA BOOKING
  // -----------------------------------------------------------
  // GET   /api/poojas            — List all poojas
  // GET   /api/poojas/slots      — Available time slots for a date
  // POST  /api/poojas/book       — Book a pooja slot
  POOJAS: '/api/poojas',
  POOJA_SLOTS: '/api/poojas/slots',
  BOOK_POOJA: '/api/poojas/book',

  // -----------------------------------------------------------
  // EVENTS
  // -----------------------------------------------------------
  // GET   /api/events            — List upcoming events
  // GET   /api/events/:id        — Event details
  // POST  /api/events/register   — Register for an event
  EVENTS: '/api/events',
  EVENT_DETAIL: '/api/events/:id',
  EVENT_REGISTER: '/api/events/register',

  // -----------------------------------------------------------
  // GALLERY / MEDIA
  // -----------------------------------------------------------
  // GET   /api/gallery           — All gallery images
  // GET   /api/gallery/albums    — Gallery albums
  // GET   /api/gallery/:albumId  — Images in specific album
  GALLERY: '/api/gallery',
  GALLERY_ALBUMS: '/api/gallery/albums',
  GALLERY_ALBUM: '/api/gallery/:albumId',

  // -----------------------------------------------------------
  // BLOG / NEWS
  // -----------------------------------------------------------
  // GET   /api/blog              — List blog posts
  // GET   /api/blog/:slug        — Single blog post
  BLOG_POSTS: '/api/blog',
  BLOG_POST: '/api/blog/:slug',

  // -----------------------------------------------------------
  // CONTACT
  // -----------------------------------------------------------
  // POST  /api/contact           — Send contact message
  CONTACT: '/api/contact',

  // -----------------------------------------------------------
  // NEWSLETTER
  // -----------------------------------------------------------
  // POST  /api/newsletter        — Subscribe to newsletter
  // DELETE /api/newsletter       — Unsubscribe
  NEWSLETTER: '/api/newsletter',

  // -----------------------------------------------------------
  // AUTHENTICATION (Future — when user accounts are added)
  // -----------------------------------------------------------
  // POST  /api/auth/login        — Login with email/password or Google OAuth
  // POST  /api/auth/register     — Create new account
  // POST  /api/auth/logout       — Logout (clear session)
  // GET   /api/auth/me           — Get current user profile
  AUTH_LOGIN: '/api/auth/login',
  AUTH_REGISTER: '/api/auth/register',
  AUTH_LOGOUT: '/api/auth/logout',
  AUTH_ME: '/api/auth/me',

  // -----------------------------------------------------------
  // USER DASHBOARD (Future)
  // -----------------------------------------------------------
  USER_PROFILE: '/api/user/profile',
  USER_DONATIONS: '/api/user/donations',
  USER_BOOKINGS: '/api/user/bookings',

  // -----------------------------------------------------------
  // ADMIN (Future — separate admin panel)
  // -----------------------------------------------------------
  ADMIN_DASHBOARD: '/api/admin/dashboard',
  ADMIN_SEVAS: '/api/admin/sevas',
  ADMIN_EVENTS: '/api/admin/events',
  ADMIN_DONATIONS: '/api/admin/donations',
  ADMIN_GALLERY: '/api/admin/gallery',
  ADMIN_USERS: '/api/admin/users',
}

// ============================================================
// PAYMENT CONFIGURATION PLACEHOLDERS
// Razorpay integration — configure when payment is implemented
// ============================================================

export const PAYMENT_CONFIG = {
  // Replace with actual Razorpay Key ID from environment
  RAZORPAY_KEY_ID: import.meta.env.VITE_RAZORPAY_KEY_ID || 'rzp_test_placeholder',
  CURRENCY: 'INR',
  // Template for Razorpay options object
  // options = {
  //   key: PAYMENT_CONFIG.RAZORPAY_KEY_ID,
  //   amount: amount * 100,  // in paise
  //   currency: PAYMENT_CONFIG.CURRENCY,
  //   name: 'Sri Manakula Vinayagar Devasthanam',
  //   description: 'Temple Donation',
  //   handler: (response) => { /* verify payment via backend */ },
  // }
}
