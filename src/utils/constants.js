// ============================================================
// CONSTANTS — Static data for UI
// When backend is ready, replace arrays with API fetch calls
// ============================================================

// Navigation links
export const NAV_LINKS = [
  { label: 'Home', path: '/' },
  { label: 'About Us', path: '/about' },
  { label: 'History', path: '/history' },
  { label: 'Sevas', path: '/sevas' },
  { label: 'Book Pooja', path: '/book-pooja' },
  { label: 'Donations', path: '/donations' },
  { label: 'Gallery', path: '/gallery' },
  { label: 'Blog', path: '/blog' },
  { label: 'Contact', path: '/contact' },
]

// Contact info (top bar)
export const CONTACT_INFO = {
  phone: '+91 413 222 3707',
  email: 'info@manakulavinayagartemple.org',
  address: 'Manakula Vinayagar Koil Street, Puducherry – 605 001',
  timings: [
    { session: 'Morning', time: '5:30 AM – 12:30 PM' },
    { session: 'Evening', time: '4:00 PM – 9:30 PM' },
  ],
  social: {
    facebook: 'https://facebook.com',
    instagram: 'https://instagram.com',
    youtube: 'https://youtube.com',
  },
}

// Donation preset amounts
export const DONATION_AMOUNTS = [100, 500, 1000, 2500, 5000]

// Trust badges for donation section
export const TRUST_BADGES = [
  {
    id: 'secure',
    icon: 'Shield',
    label: 'Secure & Trusted',
    color: '#2D4A27',
  },
  {
    id: 'instant',
    icon: 'Zap',
    label: 'Instant Receipt',
    color: '#C8961E',
  },
  {
    id: 'supports',
    icon: 'Heart',
    label: 'Supports Activities',
    color: '#7B1F20',
  },
  {
    id: 'serve',
    icon: 'Globe',
    label: 'Serve from Anywhere',
    color: '#2D4A27',
  },
]

// Temple services
// Future: replace with GET /api/sevas
export const SERVICES = [
  {
    id: 'moolavar-abishekam',
    title: 'Moolavar Abishekam',
    description: 'The sacred bathing ritual of Lord Vinayagar with holy waters, milk, honey, and sandalwood paste — invoking divine blessings for health and prosperity.',
    image: '/assets/images/svc_abishekam.png',
    price: '₹501',
    duration: '45 mins',
    slug: 'moolavar-abishekam',
  },
  {
    id: 'homam',
    title: 'Homam',
    description: 'Sacred fire rituals performed by expert Vedic priests with ancient mantras, offering ghee and herbs into the holy fire to invoke blessings and remove obstacles.',
    image: '/assets/images/svc_homam.png',
    price: '₹1,001',
    duration: '2 hours',
    slug: 'homam',
  },
  {
    id: 'chariot-procession',
    title: 'Chariot Procession',
    description: 'The divine chariot procession through the sacred temple streets — a grand celebration where Lord Vinayagar blesses all devotees on His auspicious journey.',
    image: '/assets/images/svc_chariot.png',
    price: '₹2,501',
    duration: 'Festival Day',
    slug: 'chariot-procession',
  },
  {
    id: 'prasadam-offering',
    title: 'Prasadam Offering',
    description: 'Sacred blessed food prepared with devotion and offered to Lord Vinayagar. The prasadam is distributed to all devotees as a symbol of divine grace and love.',
    image: '/assets/images/svc_prasadam.png',
    price: '₹251',
    duration: '30 mins',
    slug: 'prasadam-offering',
  },
  {
    id: 'thirukalyanam',
    title: 'Thirukalyanam',
    description: 'The auspicious divine wedding ceremony of Lord Vinayagar — a grand sacred celebration performed with full Vedic rituals, bringing joy and blessings to all.',
    image: '/assets/images/svc_kalyanam.png',
    price: '₹5,001',
    duration: '3 hours',
    slug: 'thirukalyanam',
  },
  {
    id: 'thonnai-prasadam',
    title: 'Thonnai Prasadam',
    description: 'Traditional sacred prasadam served in leaf cups (thonnai) — a pure and humble offering to Lord Vinayagar, distributed to all visiting devotees with divine blessings.',
    image: '/assets/images/svc_thonnai.png',
    price: '₹101',
    duration: '20 mins',
    slug: 'thonnai-prasadam',
  },
]

// Upcoming events
// Future: replace with GET /api/events
export const EVENTS = [
  {
    id: 'vinayagar-chaturthi-2026',
    title: 'Vinayagar Chaturthi',
    subtitle: 'Event Pooja',
    description: 'Festival event pooja with full rituals and traditions. Special abhishekam and homam performed for all devotees.',
    date: 'Aug 27, 2026',
    image: '/assets/images/svc_abishekam.png',
  },
  {
    id: 'thirukalyanam-annual',
    title: 'Thiru Kalyanam',
    subtitle: 'Annual Festival',
    description: 'Annual seven-consecration ceremony and integrated pooja. A sacred divine wedding celebration.',
    date: 'Sep 15, 2026',
    image: '/assets/images/svc_kalyanam.png',
  },
  {
    id: 'thonnai-distribution',
    title: 'Thonnai Prasadam',
    subtitle: 'Monthly Offering',
    description: 'Monthly sacred prasadam distribution to all devotees and temple visitors. Come receive divine blessings.',
    date: 'Jul 10, 2026',
    image: '/assets/images/svc_thonnai.png',
  },
]

// Footer links
export const FOOTER_LINKS = {
  quickLinks: [
    { label: 'About Us', path: '/about' },
    { label: 'Book Pooja', path: '/book-pooja' },
    { label: 'Daily Sevas', path: '/sevas' },
    { label: 'Donations', path: '/donations' },
    { label: 'Gallery', path: '/gallery' },
    { label: 'Contact Us', path: '/contact' },
  ],
  services: [
    { label: 'Daily Puja', path: '/sevas' },
    { label: 'Special Poojas', path: '/sevas' },
    { label: 'Thiru Procession', path: '/sevas' },
    { label: 'Thirukalyanam', path: '/sevas' },
    { label: 'Abhishekam', path: '/sevas' },
    { label: 'e-Hundi', path: '/donations' },
  ],
  information: [
    { label: 'Prasad', path: '/about' },
    { label: 'News & Updates', path: '/blog' },
    { label: 'Blog', path: '/blog' },
    { label: 'Rules', path: '/about' },
  ],
}

// Payment logos
export const PAYMENT_METHODS = [
  { name: 'Razorpay', alt: 'Razorpay' },
  { name: 'Visa', alt: 'Visa' },
  { name: 'Mastercard', alt: 'Mastercard' },
  { name: 'UPI', alt: 'UPI' },
]
