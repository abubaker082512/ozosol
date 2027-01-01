import React, { useState } from 'react'
import { ArrowRight, CheckCircle2, Mail, MapPin } from 'lucide-react'
import { FadeIn } from '../motion/ScrollReveal'

export const ContactSection: React.FC = () => {
  const [submitted, setSubmitted] = useState(false)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [details, setDetails] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!name.trim() || !email.trim()) return
    setSubmitted(true)
  }

  return (
    <section
      id="contact"
      className="relative overflow-hidden py-24 lg:py-32"
      style={{
        background:
          'linear-gradient(180deg, #FFFFFF 0%, #F4F8FC 50%, #EAF2FC 100%)',
      }}
    >
      {/* Subtle atmospheric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full opacity-70 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(37,99,235,0.12) 0%, rgba(14,165,233,0.08) 50%, transparent 75%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
        <div className="glass-surface mx-auto max-w-5xl rounded-3xl p-8 sm:p-12 lg:p-14">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left Info */}
            <div className="lg:col-span-5">
              <FadeIn>
                <span className="text-xs font-semibold tracking-widest text-[#2563EB] uppercase">
                  Start a Conversation
                </span>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0A1628] sm:text-4xl">
                  Ready to Build{' '}
                  <span className="gradient-text-blue">What&apos;s Next?</span>
                </h2>
                <p className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-base">
                  Share your technical goals or product vision. Our principal
                  architects respond within one business day.
                </p>

                <div className="mt-8 space-y-4">
                  <div className="flex items-center gap-3 text-sm text-[#334155]">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#DBEAFE] bg-[#EFF6FF] text-[#2563EB]">
                      <Mail className="h-4 w-4" />
                    </div>
                    <span>hello@ozosolutions.com</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-[#334155]">
                    <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#DBEAFE] bg-[#EFF6FF] text-[#2563EB]">
                      <MapPin className="h-4 w-4" />
                    </div>
                    <span>Global Delivery • Remote &amp; Enterprise On-Site</span>
                  </div>
                </div>
              </FadeIn>
            </div>

            {/* Right Form */}
            <div className="lg:col-span-7">
              {submitted ? (
                <div className="flex h-full flex-col items-center justify-center rounded-2xl border border-[#DBEAFE] bg-[#EFF6FF]/60 p-8 text-center">
                  <CheckCircle2 className="h-12 w-12 text-[#2563EB]" />
                  <h3 className="mt-4 text-xl font-bold text-[#0A1628]">
                    Inquiry Received
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-[#475569]">
                    Thank you, {name}. Our engineering leadership team will
                    reach out to <span className="font-medium">{email}</span>{' '}
                    shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false)
                      setName('')
                      setEmail('')
                      setDetails('')
                    }}
                    className="mt-6 rounded-xl border border-[#CBD5E1] bg-white px-5 py-2.5 text-xs font-semibold text-[#0A1628] transition hover:border-[#94A3B8]"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name"
                        className="mb-1.5 block text-xs font-semibold text-[#334155]"
                      >
                        Full Name
                      </label>
                      <input
                        id="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Morgan"
                        className="w-full rounded-xl border border-[#CBD5E1] bg-white/90 px-4 py-3 text-sm text-[#0A1628] placeholder-[#94A3B8] transition outline-none focus:border-[#2563EB] focus:ring-3 focus:ring-[#2563EB]/15"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-1.5 block text-xs font-semibold text-[#334155]"
                      >
                        Work Email
                      </label>
                      <input
                        id="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@enterprise.com"
                        className="w-full rounded-xl border border-[#CBD5E1] bg-white/90 px-4 py-3 text-sm text-[#0A1628] placeholder-[#94A3B8] transition outline-none focus:border-[#2563EB] focus:ring-3 focus:ring-[#2563EB]/15"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="details"
                      className="mb-1.5 block text-xs font-semibold text-[#334155]"
                    >
                      Project Scope &amp; Objectives
                    </label>
                    <textarea
                      id="details"
                      rows={4}
                      value={details}
                      onChange={(e) => setDetails(e.target.value)}
                      placeholder="Tell us about the platform, AI workflow, or cloud architecture you are looking to build..."
                      className="w-full resize-none rounded-xl border border-[#CBD5E1] bg-white/90 px-4 py-3 text-sm text-[#0A1628] placeholder-[#94A3B8] transition outline-none focus:border-[#2563EB] focus:ring-3 focus:ring-[#2563EB]/15"
                    />
                  </div>

                  <button
                    type="submit"
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_10px_25px_-6px_rgba(37,99,235,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8] sm:w-auto"
                  >
                    <span>Request Technical Consultation</span>
                    <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
