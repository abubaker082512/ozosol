import React, { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Capabilities', href: '#capabilities' },
  { label: 'Architecture', href: '#architecture' },
  { label: 'Solutions', href: '#solutions' },
  { label: 'About', href: '#why-ozo' },
]

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#E2E8F0]/90 bg-white/82 shadow-[0_4px_24px_rgba(10,22,40,0.04)] backdrop-blur-xl'
          : 'border-b border-transparent bg-white/40 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Brand Mark */}
        <a
          href="#top"
          className="group flex items-center gap-2.5 text-[#0A1628] focus:outline-none"
        >
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#2563EB] to-[#0EA5E9] shadow-[0_6px_16px_-4px_rgba(37,99,235,0.45)] transition-transform duration-200 group-hover:scale-105">
            <div className="h-3.5 w-3.5 rounded-full border-2 border-white" />
          </div>
          <span className="font-['Plus_Jakarta_Sans'] text-lg font-bold tracking-tight">
            OZO <span className="font-semibold text-[#2563EB]">SOLUTIONS</span>
          </span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#475569] transition-colors duration-150 hover:text-[#0A1628]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#contact"
            className="rounded-xl bg-[#2563EB] px-4.5 py-2.5 text-sm font-semibold text-white shadow-[0_6px_18px_-4px_rgba(37,99,235,0.4)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1D4ED8]"
          >
            Start a Project
          </a>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          aria-label="Toggle navigation menu"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white/80 text-[#0A1628] md:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E2E8F0] bg-white/95 px-6 py-5 backdrop-blur-xl md:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-base font-medium text-[#334155] hover:text-[#2563EB]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex justify-center rounded-xl bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white"
            >
              Start a Project
            </a>
          </div>
        </div>
      )}
    </header>
  )
}
