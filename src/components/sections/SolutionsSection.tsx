import React from 'react'
import { ArrowUpRight } from 'lucide-react'
import { LightWaves } from '../backgrounds/LightWaves'
import { FadeIn, StaggerCard, StaggerGrid } from '../motion/ScrollReveal'

const solutions = [
  {
    category: 'Financial Infrastructure',
    title: 'Real-Time Risk & Settlement Engine',
    metric: '4.2x Faster Processing',
    description:
      'Re-architected a legacy settlement core into an event-driven distributed platform handling millions of daily transactions with sub-40ms latency.',
    tags: ['Distributed Systems', 'Go & TypeScript', 'Zero-Trust'],
  },
  {
    category: 'Enterprise AI',
    title: 'Autonomous Knowledge Copilot',
    metric: '68% Operational Time Saved',
    description:
      'Deployed a private, citation-backed retrieval and workflow automation platform across 12,000+ internal engineering and operations documents.',
    tags: ['LLM Orchestration', 'Vector Search', 'RBAC'],
  },
  {
    category: 'Global SaaS Platform',
    title: 'Multi-Region Telemetry & Control Plane',
    metric: '99.995% Measured Uptime',
    description:
      'Designed and built a unified cloud control plane with live streaming metrics, automated anomaly alerts, and role-scoped tenant isolation.',
    tags: ['React & WebSockets', 'Kubernetes', 'Observability'],
  },
]

export const SolutionsSection: React.FC = () => {
  return (
    <section
      id="solutions"
      className="relative overflow-hidden bg-[#F4F8FC] py-24 lg:py-32"
    >
      <LightWaves flip />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <span className="text-xs font-semibold tracking-widest text-[#2563EB] uppercase">
              Selected Impact
            </span>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0A1628] sm:text-4xl">
              Systems Built for{' '}
              <span className="gradient-text-blue">Measurable Scale</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#475569] sm:text-base">
            We measure success by production reliability, engineering velocity,
            and tangible business outcomes.
          </p>
        </FadeIn>

        <StaggerGrid className="mt-14 grid gap-7 lg:grid-cols-3">
          {solutions.map((item) => (
            <StaggerCard key={item.title}>
              <article className="card-light-premium flex h-full flex-col justify-between rounded-2xl p-7">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-xs font-semibold tracking-wider text-[#2563EB] uppercase">
                      {item.category}
                    </span>
                    <ArrowUpRight className="h-4 w-4 text-[#94A3B8]" />
                  </div>

                  <h3 className="mt-3 text-xl font-bold text-[#0A1628]">
                    {item.title}
                  </h3>

                  <div className="mt-3 inline-block rounded-lg border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#1D4ED8]">
                    {item.metric}
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-[#475569]">
                    {item.description}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-2 border-t border-[#F1F5F9] pt-5">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md border border-[#E2E8F0] bg-[#F8FAFC] px-2.5 py-1 text-xs font-medium text-[#475569]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </article>
            </StaggerCard>
          ))}
        </StaggerGrid>
      </div>
    </section>
  )
}
