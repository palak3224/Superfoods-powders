import React from 'react'
import HeroSection from './Components/Hero'
import AboutSection from './Components/AboutSection'
import TopProductsSection from './Components/TopProductsSection'
import BenefitsSection from './Components/BenefitsSection'
import SuperfoodCTA from './Components/SuperfoodCTA'

function Home() {
  return (
    <div>
      <HeroSection />
      <AboutSection />
      <TopProductsSection />
      <BenefitsSection />
      <SuperfoodCTA />
    </div>
  )
}

export default Home