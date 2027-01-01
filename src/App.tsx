import { MotionConfig } from 'framer-motion'
import { Navbar } from './components/layout/Navbar'
import { HeroSection } from './components/hero/HeroSection'
import { MetricsBar } from './components/sections/MetricsBar'
import { ServicesSection } from './components/sections/ServicesSection'
import { ArchitectureSection } from './components/sections/ArchitectureSection'
import { SolutionsSection } from './components/sections/SolutionsSection'
import { WhyOzoSection } from './components/sections/WhyOzoSection'
import { ContactSection } from './components/sections/ContactSection'
import { Footer } from './components/layout/Footer'

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-white text-[#0A1628]">
        <Navbar />
        <main>
          <HeroSection />
          <MetricsBar />
          <ServicesSection />
          <ArchitectureSection />
          <SolutionsSection />
          <WhyOzoSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}

export default App
