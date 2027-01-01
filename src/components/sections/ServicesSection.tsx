import React from 'react'
import {
  BrainCircuit,
  CloudCog,
  Code2,
  Database,
  Layers,
  ShieldCheck,
} from 'lucide-react'
import { LightWaves } from '../backgrounds/LightWaves'
import { FadeIn, StaggerCard, StaggerGrid } from '../motion/ScrollReveal'

const services = [
  {
    icon: BrainCircuit,
    title: 'AI & Intelligent Systems',
    description:
      'Production-grade LLM orchestration, autonomous agent workflows, and custom ML pipelines engineered for enterprise accuracy.',
  },
  {
    icon: CloudCog,
    title: 'Cloud & Distributed Architecture',
    description:
      'Multi-region Kubernetes, serverless microservices, and zero-downtime infrastructure designed for global resilience.',
  },
  {
    icon: Code2,
    title: 'Custom Enterprise Software',
    description:
      'Mission-critical platforms built with clean domain-driven architecture, strict type safety, and long-term maintainability.',
  },
  {
    icon: Layers,
    title: 'Product Design & Engineering',
    description:
      'Precision interfaces inspired by world-class software brands—combining clarity, speed, and effortless user workflows.',
  },
  {
    icon: Database,
    title: 'Data & Analytics Platforms',
    description:
      'Real-time streaming pipelines, unified data lakes, and executive telemetry dashboards that turn raw signals into decisions.',
  },
  {
    icon: ShieldCheck,
    title: 'Security & DevSecOps',
    description:
      'Automated compliance gates, zero-trust identity architecture, and continuous observability embedded from day one.',
  },
]

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="capabilities"
      className="relative overflow-hidden bg-[#F4F8FC] py-24 lg:py-32"
    >
      {/* Animation D: Subtle background light waves */}
      <LightWaves />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-semibold tracking-widest text-[#2563EB] uppercase">
            Core Capabilities
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0A1628] sm:text-4xl">
            Precision Engineering Across the{' '}
            <span className="gradient-text-blue">Modern Stack</span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569] sm:text-lg">
            Every system we deliver is built for clarity, performance, and
            sustained competitive advantage.
          </p>
        </FadeIn>

        <StaggerGrid className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const Icon = service.icon
            return (
              <StaggerCard key={service.title}>
                <div className="card-light-premium group flex h-full flex-col rounded-2xl p-7">
                  <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl border border-[#DBEAFE] bg-[#EFF6FF] text-[#2563EB] transition-colors duration-200 group-hover:bg-[#2563EB] group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-[#0A1628]">
                    {service.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {service.description}
                  </p>
                </div>
              </StaggerCard>
            )
          })}
        </StaggerGrid>
      </div>
    </section>
  )
}
