import ContactHero from '@/components/ContactHeroSection'
import ContactSection from '@/components/ContactSection'
import CTABanner from '@/components/CTABanner'
import Footer from '@/components/Footer'
import React from 'react'

export const metadata = {
  title: "Contact Us | Bizriods",
  description: "Tell us about your challenge — we’ll craft the solution."
};

const page = () => {
  
  return (
    <section>
        <ContactHero/>
        <ContactSection/>
        <CTABanner/>
        <Footer/>
        
    </section>
  )
}

export default page