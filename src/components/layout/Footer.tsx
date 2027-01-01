import React from 'react'

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[#E2E8F0] bg-white py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 sm:flex-row lg:px-8">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-[#2563EB] to-[#0EA5E9]">
            <div className="h-3 w-3 rounded-full border-2 border-white" />
          </div>
          <span className="font-['Plus_Jakarta_Sans'] text-base font-bold tracking-tight text-[#0A1628]">
            OZO <span className="text-[#2563EB]">SOLUTIONS</span>
          </span>
        </div>

        <nav className="flex flex-wrap items-center justify-center gap-6 text-sm text-[#64748B]">
          <a href="#capabilities" className="transition hover:text-[#0A1628]">
            Capabilities
          </a>
          <a href="#architecture" className="transition hover:text-[#0A1628]">
            Architecture
          </a>
          <a href="#solutions" className="transition hover:text-[#0A1628]">
            Solutions
          </a>
          <a href="#contact" className="transition hover:text-[#0A1628]">
            Contact
          </a>
        </nav>

        <p className="text-xs text-[#64748B]">
          &copy; {new Date().getFullYear()} Ozo Solutions. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
