import React from 'react'

interface LightWavesProps {
  flip?: boolean
}

/**
 * Animation D — Background Light Waves
 * Animated SVG wave patterns with subtle blue and violet gradients
 * to create depth in #F4F8FC sections.
 */
export const LightWaves: React.FC<LightWavesProps> = ({ flip = false }) => {
  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-x-0 overflow-hidden select-none ${
        flip ? 'bottom-0 rotate-180' : 'top-0'
      }`}
    >
      <svg
        viewBox="0 0 1440 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="animate-wave-drift h-[140px] w-[108%] max-w-none opacity-80 sm:h-[180px]"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="ozoWaveGrad1" x1="0" y1="0" x2="1440" y2="180" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.06" />
            <stop offset="50%" stopColor="#0EA5E9" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#7C3AED" stopOpacity="0.05" />
          </linearGradient>
          <linearGradient id="ozoWaveGrad2" x1="1440" y1="0" x2="0" y2="200" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.05" />
            <stop offset="60%" stopColor="#2563EB" stopOpacity="0.04" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </linearGradient>
        </defs>

        <path
          d="M0,96 C240,164 480,32 720,96 C960,160 1200,44 1440,96 L1440,0 L0,0 Z"
          fill="url(#ozoWaveGrad1)"
        />
        <path
          d="M0,128 C300,64 600,176 900,112 C1140,60 1300,110 1440,128 L1440,0 L0,0 Z"
          fill="url(#ozoWaveGrad2)"
        />
      </svg>
    </div>
  )
}
