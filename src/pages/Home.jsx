import { motion } from 'framer-motion'
import Hero from '../components/sections/Hero'
import DonationSection from '../components/sections/DonationSection'
import ServicesSection from '../components/sections/ServicesSection'
import EventsSection from '../components/sections/EventsSection'
import BottomDonation from '../components/sections/BottomDonation'
import { pageTransition } from '../utils/animations'

/**
 * Home Page — Assembles all homepage sections
 *
 * Section order (matching reference image):
 * 1. Hero
 * 2. DonationSection (e-Hundi)
 * 3. ServicesSection (2×3 grid)
 * 4. EventsSection (upcoming events)
 * 5. BottomDonation (quick donate strip)
 *
 * All heavy lifting is done by section components.
 * This file stays thin — just composition.
 */
export default function Home() {
  return (
    <motion.main
      id="home-page"
      initial="initial"
      animate="animate"
      exit="exit"
      variants={pageTransition}
    >
      {/* 1. Hero section — premium Ganesha + heading + CTA */}
      <Hero />

      {/* 2. Donation / e-Hundi section */}
      <DonationSection />

      {/* 3. Temple services grid */}
      <ServicesSection />

      {/* 4. Upcoming events */}
      <EventsSection />

      {/* 5. Quick donation strip above footer */}
      <BottomDonation />
    </motion.main>
  )
}
