import React from 'react'
import { FadeIn } from '../motion/ScrollReveal'

const metrics = [
  { value: '99.99%', label: 'Production Uptime Architecture' },
  { value: '140+', label: 'Enterprise Systems Delivered' },
  { value: '<50ms', label: 'Global Edge Response Target' },
  { value: 'ISO-Aligned', label: 'Security & Governance Standards' },
]

export const MetricsBar: React.FC = () => {
  return (
    <section className="border-y border-[#E2E8F0] bg-white py-12">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <FadeIn>
          <div className="grid grid-cols-2 gap-8 md:grid-cols-4">
            {metrics.map((item) => (
              <div key={item.label} className="text-center md:text-left">
                <div className="font-['Plus_Jakarta_Sans'] text-2xl font-bold tracking-tight text-[#0A1628] sm:text-3xl">
                  {item.value}
                </div>
                <div className="mt-1.5 text-sm font-medium text-[#64748B]">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  )
}
