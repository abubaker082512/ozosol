import React, { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, Cpu, Globe2, Workflow } from 'lucide-react'
import { FloatingGlassElements } from '../backgrounds/FloatingGlassElements'
import { FadeIn } from '../motion/ScrollReveal'

const pillars = [
  {
    id: 'ai',
    label: 'AI Orchestration',
    icon: Cpu,
    title: 'Deterministic Intelligence at Enterprise Scale',
    summary:
      'We bridge foundational models with your proprietary data, enforcing strict guardrails, evaluation suites, and sub-second retrieval.',
    highlights: [
      'Private RAG & vector indexing with zero data leakage',
      'Automated evaluation & observability pipelines',
      'Multi-agent task orchestration with human-in-the-loop controls',
    ],
    badge: 'Latency < 180ms • SOC2-Ready',
  },
  {
    id: 'cloud',
    label: 'Cloud Fabric',
    icon: Globe2,
    title: 'Multi-Region Resilience Without Complexity',
    summary:
      'Infrastructure-as-code blueprints that scale seamlessly across AWS, GCP, and hybrid environments with automated failover.',
    highlights: [
      'Declarative Kubernetes & serverless edge routing',
      'Zero-downtime blue/green deployment pipelines',
      'FinOps telemetry to optimize compute spend by up to 40%',
    ],
    badge: '99.99% SLA • Auto-Scaling',
  },
  {
    id: 'product',
    label: 'Product Systems',
    icon: Workflow,
    title: 'Interfaces Engineered for Speed & Trust',
    summary:
      'From design systems to real-time collaborative applications, we craft software that feels effortless and institutional-grade.',
    highlights: [
      'Accessible, component-driven design systems',
      'Real-time WebSocket & edge-cached state synchronization',
      'End-to-end automated testing and performance budgets',
    ],
    badge: '60fps UI • WCAG AA Compliant',
  },
]

export const ArchitectureSection: React.FC = () => {
  const [activeId, setActiveId] = useState('ai')
  const activePillar = pillars.find((p) => p.id === activeId) ?? pillars[0]

  return (
    <section
      id="architecture"
      className="relative overflow-hidden bg-white py-24 lg:py-32"
    >
      {/* Subtle top-right radial wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 right-0 h-[500px] w-[500px] rounded-full opacity-55 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(37,99,235,0.08) 0%, rgba(124,58,237,0.05) 55%, transparent 80%)',
        }}
      />

      <FloatingGlassElements variant="section" />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left: Pillar Selector */}
          <div className="lg:col-span-5">
            <FadeIn>
              <span className="text-xs font-semibold tracking-widest text-[#2563EB] uppercase">
                Technical Architecture
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0A1628] sm:text-4xl">
                Built on{' '}
                <span className="gradient-text-blue">Proven Foundations</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                Select a discipline to explore how Ozo Solutions structures
                high-reliability systems for global organizations.
              </p>

              <div className="mt-8 flex flex-col gap-3">
                {pillars.map((pillar) => {
                  const Icon = pillar.icon
                  const isActive = pillar.id === activeId
                  return (
                    <button
                      key={pillar.id}
                      type="button"
                      onClick={() => setActiveId(pillar.id)}
                      className={`flex items-center gap-3.5 rounded-xl border px-5 py-4 text-left transition-all duration-200 ${
                        isActive
                          ? 'border-[#2563EB]/35 bg-[#F4F8FC] shadow-[0_8px_24px_-10px_rgba(37,99,235,0.2)]'
                          : 'border-[#E2E8F0] bg-white hover:border-[#CBD5E1] hover:bg-[#F8FAFC]'
                      }`}
                    >
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                          isActive
                            ? 'bg-[#2563EB] text-white'
                            : 'bg-[#EFF6FF] text-[#2563EB]'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-sm font-semibold text-[#0A1628]">
                          {pillar.label}
                        </div>
                        <div className="text-xs text-[#64748B]">
                          {pillar.badge}
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>
            </FadeIn>
          </div>

          {/* Right: Interactive Detail Card */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePillar.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="glass-surface rounded-3xl p-8 sm:p-10"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-[#DBEAFE] bg-[#EFF6FF] px-3.5 py-1 text-xs font-semibold text-[#2563EB]">
                  {activePillar.badge}
                </div>

                <h3 className="mt-5 text-2xl font-bold text-[#0A1628] sm:text-3xl">
                  {activePillar.title}
                </h3>

                <p className="mt-4 text-base leading-relaxed text-[#475569]">
                  {activePillar.summary}
                </p>

                <div className="mt-8 space-y-3.5 border-t border-[#E2E8F0] pt-6">
                  {activePillar.highlights.map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#2563EB]" />
                      <span className="text-sm font-medium text-[#1E293B]">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
