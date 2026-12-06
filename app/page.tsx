"use client"

import Navigation from "@/components/layout/navigation"
import HeroSection from "@/components/home/hero-section"
import FeaturedBikes from "@/components/home/featured-bikes"
import Testimonials from "@/components/home/testimonials"
import BrandsSection from "@/components/home/brands-section"
import ServicesSection from "@/components/home/services-section"
import ContactSection from "@/components/home/contact-section"
import Footer from "@/components/layout/footer"

export default function Home() {
  return (
    <main>
      <Navigation />
      <HeroSection />
      <FeaturedBikes />
      <Testimonials />
      <BrandsSection />
      <ServicesSection />
      <ContactSection />
      <Footer />
    </main>
  )
}
