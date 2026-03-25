'use client'

import { useState, useEffect } from 'react'
import { BinaryRainPattern, DigitalCircuitPathPattern, StarFieldPattern, WarpSpeedStarsPattern } from './common/backgroundPatterns'
import HudFrame from './common/hudFrame'
import { DigitalDisplay, RainbowText } from './common/hudTerminal'

export default function Header() {
  const [time, setTime] = useState('')
  const [date, setDate] = useState('')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const updateTime = () => {
      const now = new Date()
      setTime(now.toLocaleTimeString())
      setDate(now.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'numeric',
        day: 'numeric',
        timeZoneName: 'short'
      }))
    }
    
    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  return (
    <div className="relative h-20 bg-slate-800/80 backdrop-blur-xl border-b border-slate-700/50 overflow-hidden">
      {/* Background Patterns */}
      <div className="absolute inset-0 opacity-20">
        <BinaryRainPattern />
        <DigitalCircuitPathPattern />
        <WarpSpeedStarsPattern />
        <StarFieldPattern />
      </div>
      
      {/* Header Content */}
      <div className="relative z-10 h-full px-6">
        <div className="flex items-center justify-between h-full">
          {/* Logo/Title */}
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-cyan-400 to-purple-500 flex items-center justify-center">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/>
              </svg>
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                SOLANA SNIPER
              </h1>
              <p className="text-sm text-slate-400">v0.1.0 - Advanced Trading Bot</p>
            </div>
          </div>

          {/* Status Indicators */}
          <div className="flex items-center space-x-6">
            {/* Connection Status */}
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></div>
              <span className="text-sm text-slate-300">Connected</span>
            </div>

            {/* Time Display */}
            <div className="text-right">
              <div className="text-lg font-mono text-cyan-400">
                {mounted ? time : '--:--:--'}
              </div>
              <div className="text-xs text-slate-400">
                {mounted ? date : '--/--/----'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}