'use client'

import PropTypes from 'prop-types'
import { useEffect, useState } from 'react'

const PatternBase = ({ className = '', children, opacity = 'opacity-20' }) => (
  <div className={`absolute inset-0 overflow-hidden pointer-events-none ${opacity} ${className}`}>
    {children}
  </div>
)

PatternBase.propTypes = {
  className: PropTypes.string,
  children: PropTypes.node,
  opacity: PropTypes.string
}

export const HexPattern = () => (
  <PatternBase>
    <svg className="absolute inset-0 w-full h-full">
      <pattern id="hex" width="60" height="60" patternUnits="userSpaceOnUse">
        <path
          d="M30 0l25.98 15v30L30 60 4.02 45V15z"
          className="stroke-primary stroke-2 fill-none glow-effect"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </pattern>
      <rect width="100%" height="100%" fill="url(#hex)" className="animate-pattern-move" />
    </svg>
  </PatternBase>
)

export const GridPattern = () => (
  <PatternBase opacity="opacity-10">
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/30 to-transparent animate-pattern-slide" />
  </PatternBase>
)

export const ScanVerticalLine = () => (
  <PatternBase opacity="opacity-30">
    <div className="relative w-full h-full">
      <div className="absolute w-full h-[2px] bg-primary/30">
        <div className="w-full h-full bg-gradient-to-r from-transparent via-primary to-transparent animate-scanVertical" />
      </div>
    </div>
  </PatternBase>
)

export const ScanHorizontalLine = () => (
  <PatternBase opacity="opacity-30">
    <div className="relative w-full h-full">
      <div className="absolute h-full w-[2px] bg-primary/30">
        <div className="h-full w-full bg-gradient-to-b from-transparent via-primary to-transparent animate-scanHorizontal" />
      </div>
    </div>
  </PatternBase>
)

export const DiamondPattern = () => (
  <PatternBase>
    <svg className="absolute inset-0 w-full h-full">
      <pattern id="diamond" width="80" height="80" patternUnits="userSpaceOnUse">
        <path
          d="M40 0L80 40L40 80L0 40Z"
          className="stroke-primary stroke-2 fill-none glow-effect"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </pattern>
      <rect width="100%" height="100%" fill="url(#diamond)" className="animate-pattern-move" />
    </svg>
  </PatternBase>
)

export const StarFieldPattern = () => {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <PatternBase />
  }

  return (
    <PatternBase>
      {Array.from({ length: 50 }, (_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-primary rounded-full animate-star-twinkle glow-effect"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 5}s`
          }}
        />
      ))}
    </PatternBase>
  )
}

export const CircuitPattern = () => (
  <PatternBase opacity="opacity-25">
    <svg className="absolute inset-0 w-full h-full">
      <pattern id="circuit" width="90" height="90" patternUnits="userSpaceOnUse">
        <circle
          cx="45"
          cy="45"
          r="40"
          className="stroke-primary stroke-2 fill-none glow-effect"
          strokeDasharray="10 5"
        />
        <line
          x1="0"
          y1="45"
          x2="45"
          y2="45"
          className="stroke-primary stroke-2 glow-effect"
          strokeDasharray="5 3"
        />
      </pattern>
      <rect width="100%" height="100%" fill="url(#circuit)" className="animate-pattern-slide" />
    </svg>
  </PatternBase>
)

export const RotatingDotsPattern = () => (
  <PatternBase>
    <div className="absolute inset-0 flex items-center justify-center">
      {Array.from({ length: 12 }, (_, i) => (
        <div
          key={i}
          className="absolute w-2 h-2 bg-primary rounded-full animate-rotating-dots glow-effect"
          style={{
            transform: `rotate(${i * 30}deg) translateY(-50px)`,
            animationDelay: `${i * 0.1}s`
          }}
        />
      ))}
    </div>
  </PatternBase>
)

export const MatrixRainPattern = () => {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <PatternBase />
  }

  return (
    <PatternBase>
      {Array.from({ length: 30 }, (_, i) => (
        <div
          key={i}
          className="absolute font-mono text-lg text-primary matrix-char glow-effect animate-matrix-fall"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`
          }}
        >
          {String.fromCharCode(0x30a0 + Math.floor(Math.random() * 96))}
        </div>
      ))}
    </PatternBase>
  )
}

export const BinaryRainPattern = () => {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <PatternBase />
  }

  return (
    <PatternBase>
      {Array.from({ length: 25 }, (_, i) => (
        <div
          key={i}
          className="absolute font-mono text-sm text-primary binary-char glow-effect animate-binary-fall"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`
          }}
        >
          {(Math.random() > 0.5 ? '1' : '0').repeat(10)}
        </div>
      ))}
    </PatternBase>
  )
}

export const CircuitFlowPattern = () => (
  <PatternBase>
    <svg className="absolute inset-0 w-full h-full">
      <circle
        cx="50%"
        cy="50%"
        r="40%"
        className="stroke-primary stroke-2 fill-none animate-circuit-flow glow-effect"
        strokeDasharray="20 10"
      />
      <circle
        cx="50%"
        cy="50%"
        r="30%"
        className="stroke-primary stroke-2 fill-none animate-circuit-flow glow-effect"
        strokeDasharray="20 10"
        style={{ animationDelay: '1s' }}
      />
    </svg>
  </PatternBase>
)

export const PulsingRingsPattern = () => (
  <PatternBase>
    <div className="absolute inset-0 flex items-center justify-center">
      {Array.from({ length: 3 }, (_, i) => (
        <div
          key={i}
          className="absolute w-32 h-32 border-2 border-primary rounded-full animate-pulsing-rings glow-effect"
          style={{
            animationDelay: `${i * 0.5}s`
          }}
        />
      ))}
    </div>
  </PatternBase>
)

export const DigitalCircuitPathPattern = () => {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <PatternBase opacity="opacity-25" />
  }

  return (
    <PatternBase opacity="opacity-25">
      <svg className="absolute inset-0 w-full h-full">
        {Array.from({ length: 10 }, (_, i) => {
          const startX = Math.random() * 100
          const startY = Math.random() * 100
          const endX = startX + (Math.random() * 50 + 25)

          return (
            <path
              key={i}
              d={`M ${startX} ${startY} H ${endX}`}
              className="stroke-primary stroke-1 fill-none animate-digital-circuit-path glow-effect"
              strokeDasharray="5 3"
              style={{ animationDelay: `${i * 0.3}s` }}
            />
          )
        })}
      </svg>
    </PatternBase>
  )
}

export const WarpSpeedStarsPattern = () => {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return <PatternBase />
  }

  return (
    <PatternBase>
      {Array.from({ length: 50 }, (_, i) => (
        <div
          key={i}
          className="absolute w-1 h-1 bg-primary rounded-full animate-warp-speed-star glow-effect"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`
          }}
        />
      ))}
    </PatternBase>
  )
}

export default {
  HexPattern,
  GridPattern,
  ScanVerticalLine,
  ScanHorizontalLine,
  DiamondPattern,
  CircuitPattern,
  StarFieldPattern,
  CircuitFlowPattern,
  RotatingDotsPattern,
  PulsingRingsPattern,
  MatrixRainPattern,
  BinaryRainPattern,
  DigitalCircuitPathPattern,
  WarpSpeedStarsPattern
}
