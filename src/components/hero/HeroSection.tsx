import React from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import { HeroGradientMesh } from '../backgrounds/HeroGradientMesh'
import { ParticleNetwork } from '../backgrounds/ParticleNetwork'
import { FloatingGlassElements } from '../backgrounds/FloatingGlassElements'
import { HeroVisual3D } from './HeroVisual3D'

export const HeroSection: React.FC = () => {
  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] items-center overflow-hidden bg-white pt-24 pb-16 lg:pt-28 lg:pb-24"
    >
      {/* Animation A: Moving atmospheric gradient mesh */}
      <HeroGradientMesh />

      {/* Animation B: Delicate particle network */}
      <ParticleNetwork density={44} />

      {/* Animation C: Floating translucent glass elements */}
      <FloatingGlassElements variant="hero" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Typography & CTAs */}
          <div className="lg:col-span-6">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#E2E8F0] bg-white/85 px-4 py-1.5 text-xs font-semibold tracking-wide text-[#2563EB] shadow-[0_2px_10px_rgba(37,99,235,0.06)] backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#2563EB]" />
              <span>NEXT-GENERATION TECHNOLOGY ENGINEERING</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="text-4xl leading-[1.08] font-bold tracking-tight text-[#0A1628] sm:text-5xl lg:text-[3.75rem]"
            >
              Engineering The{' '}
              <span className="gradient-text-blue">Future.</span>
              <br />
              Building{' '}
              <span className="gradient-text-blue">What&apos;s Next.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.18,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-6 max-w-xl text-base leading-relaxed text-[#475569] sm:text-lg"
            >
              Ozo Solutions partners with ambitious enterprises to architect
              intelligent AI systems, resilient cloud platforms, and
              precision-crafted digital products built for global scale.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.65,
                delay: 0.28,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_25px_-6px_rgba(37,99,235,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] hover:shadow-[0_14px_30px_-6px_rgba(37,99,235,0.55)]"
              >
                <span>Start a Project</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>

              <a
                href="#capabilities"
                className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] bg-white/90 px-6 py-3.5 text-sm font-semibold text-[#0A1628] shadow-[0_2px_8px_rgba(15,23,42,0.04)] backdrop-blur-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#94A3B8] hover:bg-white"
              >
                <span>Explore Capabilities</span>
              </a>
            </motion.div>
          </div>

          {/* Right Column: 3D Translucent Glass Sphere & Connected Network */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              duration: 0.8,
              delay: 0.15,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative lg:col-span-6"
          >
            <HeroVisual3D />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
