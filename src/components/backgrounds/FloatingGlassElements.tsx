import React from 'react'

interface FloatingGlassElementsProps {
  variant?: 'hero' | 'section'
}

/**
 * Animation C — Floating Glass Elements
 * Translucent 3D-styled glass spheres and geometric shapes with subtle blur,
 * specular reflections, soft shadows, and slow floating motion.
 */
export const FloatingGlassElements: React.FC<FloatingGlassElementsProps> = ({
  variant = 'hero',
}) => {
  if (variant === 'section') {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden select-none"
      >
        <div
          className="animate-glass-slow glass-sphere-card absolute top-16 -left-10 h-28 w-28 rounded-full opacity-55"
          style={{ animationDelay: '-2s' }}
        />
        <div
          className="animate-glass-reverse glass-sphere-card absolute right-10 bottom-12 h-24 w-24 rounded-3xl opacity-50"
          style={{ transform: 'rotate(18deg)' }}
        />
      </div>
    )
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Top-left translucent glass sphere */}
      <div
        className="animate-glass-slow glass-sphere-card absolute top-28 left-[6%] hidden h-20 w-20 rounded-full opacity-75 lg:block"
      >
        <div className="absolute top-2.5 left-3.5 h-5 w-5 rounded-full bg-white/90 blur-[2px]" />
      </div>

      {/* Mid-left rounded glass prism */}
      <div
        className="animate-glass-reverse glass-sphere-card absolute bottom-24 left-[12%] hidden h-16 w-16 rounded-2xl opacity-65 md:block"
        style={{ animationDelay: '-4s' }}
      >
        <div className="absolute inset-2 rounded-xl border border-white/70" />
      </div>

      {/* Upper-center subtle floating ring */}
      <div
        className="animate-glass-slow absolute top-32 left-[46%] hidden h-12 w-12 rounded-full border border-[#2563EB]/20 bg-white/40 shadow-[0_8px_24px_rgba(37,99,235,0.08)] backdrop-blur-md lg:block"
        style={{ animationDelay: '-3s' }}
      />
    </div>
  )
}
