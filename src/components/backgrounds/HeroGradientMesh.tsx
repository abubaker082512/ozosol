import React from 'react'

/**
 * Animation A — Hero Background
 * Slow-moving soft blue, cyan, and violet atmospheric gradient mesh
 * with subtle translucent geometric planes for depth.
 */
export const HeroGradientMesh: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Base white to soft ice-blue wash */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, #FFFFFF 0%, #F7FAFF 55%, #F4F8FC 100%)',
        }}
      />

      {/* Primary Soft Blue Glow */}
      <div
        className="animate-mesh-a absolute -top-32 -left-24 h-[560px] w-[560px] rounded-full opacity-70 blur-[100px]"
        style={{
          background:
            'radial-gradient(circle, rgba(37,99,235,0.16) 0%, rgba(14,165,233,0.08) 50%, rgba(255,255,255,0) 75%)',
        }}
      />

      {/* Soft Cyan & Sky Glow */}
      <div
        className="animate-mesh-b absolute top-12 right-[-8%] h-[620px] w-[620px] rounded-full opacity-75 blur-[110px]"
        style={{
          background:
            'radial-gradient(circle, rgba(14,165,233,0.15) 0%, rgba(56,189,248,0.08) 45%, rgba(255,255,255,0) 75%)',
        }}
      />

      {/* Subtle Violet Accent Glow */}
      <div
        className="animate-mesh-a absolute bottom-[-140px] left-[28%] h-[480px] w-[540px] rounded-full opacity-60 blur-[105px]"
        style={{
          animationDelay: '-6s',
          background:
            'radial-gradient(circle, rgba(124,58,237,0.11) 0%, rgba(99,102,241,0.06) 50%, rgba(255,255,255,0) 75%)',
        }}
      />

      {/* Fine architectural grid lines at very low opacity */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(226,232,240,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(226,232,240,0.45) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage:
            'radial-gradient(ellipse 80% 70% at 50% 40%, black 35%, transparent 100%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 80% 70% at 50% 40%, black 35%, transparent 100%)',
        }}
      />
    </div>
  )
}
