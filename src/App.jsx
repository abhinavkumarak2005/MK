import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import Home from './pages/Home'
import AboutUs from './pages/AboutUs'
import History from './pages/History'
import Sevas from './pages/Sevas'
import BookPooja from './pages/BookPooja'
import Donations from './pages/Donations'
import Gallery from './pages/Gallery'
import Blog from './pages/Blog'
import Contact from './pages/Contact'
import './index.css'

/**
 * AnimatedRoutes — Handles page transitions using Framer Motion AnimatePresence
 * AnimatePresence requires the key to change on route change, which is why
 * useLocation() is called inside this component.
 */
function AnimatedRoutes() {
  const location = useLocation()

  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/history" element={<History />} />
        <Route path="/sevas" element={<Sevas />} />
        <Route path="/book-pooja" element={<BookPooja />} />
        <Route path="/donations" element={<Donations />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/contact" element={<Contact />} />
        {/* Catch-all: redirect to home */}
        <Route path="*" element={<Home />} />
      </Routes>
    </AnimatePresence>
  )
}

/**
 * App — Root component
 *
 * Architecture:
 * - BrowserRouter wraps everything
 * - Navbar sits OUTSIDE Routes (persists across route changes)
 * - AnimatedRoutes handles page switching with transitions
 * - Footer sits OUTSIDE Routes (persists across route changes)
 *
 * Future additions here:
 * - AuthProvider wrapper (when login is implemented)
 * - QueryClientProvider (if React Query is added for data fetching)
 * - ThemeProvider (if dark mode is added)
 * - ToastProvider (for notification toasts)
 */
export default function App() {
  return (
    <BrowserRouter>
      {/* Global navigation */}
      <Navbar />

      {/* Main content with page transitions */}
      <AnimatedRoutes />

      {/* Global footer */}
      <Footer />
    </BrowserRouter>
  )
}
