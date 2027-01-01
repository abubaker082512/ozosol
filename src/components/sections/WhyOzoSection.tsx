import React from 'react'
import { Award, Compass, Lock, Zap } from 'lucide-react'
import { FadeIn, SubtleScrollFloat } from '../motion/ScrollReveal'

const principles = [
  {
    icon: Compass,
    title: 'Architectural Clarity',
    description:
      'We eliminate unnecessary complexity, delivering clean, well-documented systems your internal teams can scale with confidence.',
  },
  {
    icon: Zap,
    title: 'Velocity Without Debt',
    description:
      'Senior-led engineering pods ship production increments weekly with automated testing and strict CI/CD quality gates.',
  },
  {
    icon: Lock,
    title: 'Security by Design',
    description:
      'Enterprise data governance, encrypted pipelines, and least-privilege access controls are built into every layer.',
  },
  {
    icon: Award,
    title: 'Global Standards',
    description:
      'Trusted by international teams across North America, Europe, and the Middle East for mission-critical delivery.',
  },
]

export const WhyOzoSection: React.FC = () => {
  return (
    <section
      id="why-ozo"
      className="relative overflow-hidden bg-white py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-12">
          {/* Left narrative */}
          <div className="lg:col-span-5">
            <FadeIn>
              <span className="text-xs font-semibold tracking-widest text-[#2563EB] uppercase">
                Why Ozo Solutions
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0A1628] sm:text-4xl">
                An Engineering Partner Built for{' '}
                <span className="gradient-text-blue">Long-Term Trust</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                Technology is only as valuable as its reliability in production.
                We combine deep systems engineering with refined product craft to
                help organizations lead their industries.
              </p>

              <SubtleScrollFloat range={16} className="mt-8">
                <div className="glass-surface rounded-2xl p-6">
                  <div className="text-xs font-semibold tracking-wider text-[#2563EB] uppercase">
                    Delivery Philosophy
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#1E293B]">
                    &ldquo;Every line of code, every interface, and every cloud
                    topology is engineered as if it will power your business for
                    the next decade.&rdquo;
                  </p>
                </div>
              </SubtleScrollFloat>
            </FadeIn>
          </div>

          {/* Right 2x2 grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
            {principles.map((item, index) => {
              const Icon = item.icon
              return (
                <FadeIn key={item.title} delay={index * 0.08}>
                  <div className="card-light-premium h-full rounded-2xl p-6">
                    <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DBEAFE] bg-[#EFF6FF] text-[#2563EB]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-semibold text-[#0A1628]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {item.description}
                    </p>
                  </div>
                </FadeIn>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
