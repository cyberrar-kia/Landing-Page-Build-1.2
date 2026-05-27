'use client'
import { useState } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Marquee from '../components/Marquee'
import Benefits from '../components/Benefits'
import Curriculum from '../components/Curriculum'
import Testimonials from '../components/Testimonials'
import WhyCourse from '../components/WhyCourse'
import Pricing from '../components/Pricing'
import Footer from '../components/Footer'
import EnrollModal from '../components/EnrollModal'

export default function Home() {
  const [modalOpen, setModalOpen] = useState(false)

  const openEnrollModal = () => setModalOpen(true)
  const closeEnrollModal = () => setModalOpen(false)

  return (
    <main>
      <Navbar />
      <Hero onEnroll={openEnrollModal} />
      <Marquee />
      <Benefits />
      <Curriculum />
      <WhyCourse />
      <Testimonials />
      <Pricing onEnroll={openEnrollModal} />
      <Footer />

      <EnrollModal isOpen={modalOpen} onClose={closeEnrollModal} />
    </main>
  )
}
