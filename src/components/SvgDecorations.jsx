import React from 'react'

// ─────────────────────────────────────────────────────────────
// Floating SVG decorations
// Usage: import { FloatingOrb, FloatingGrid, FloatingDiamond,
//                 FloatingCircuit, FloatingRings } from './SvgDecorations'
// All are absolutely/fixed positioned so they don't affect layout
// ─────────────────────────────────────────────────────────────

export function FloatingOrb({ size = 120, top, left, right, bottom, opacity = 0.18, delay = '0s' }) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 120 120"
      style={{
        position: 'absolute', top, left, right, bottom,
        pointerEvents: 'none', zIndex: 0,
        animation: `float 5s ease-in-out ${delay} infinite`,
        opacity,
      }}
    >
      <defs>
        <radialGradient id={`orbGrad-${delay}`} cx="35%" cy="35%">
          <stop offset="0%" stopColor="#a78bfa" />
          <stop offset="100%" stopColor="#7c3aed" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="60" cy="60" r="55" fill={`url(#orbGrad-${delay})`} />
      <circle cx="42" cy="42" r="12" fill="rgba(255,255,255,0.12)" />
    </svg>
  )
}

export function FloatingDiamond({ size = 80, top, left, right, bottom, opacity = 0.2, delay = '0s' }) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 80 80"
      style={{
        position: 'absolute', top, left, right, bottom,
        pointerEvents: 'none', zIndex: 0,
        animation: `floatSlow 7s ease-in-out ${delay} infinite`,
        opacity,
      }}
    >
      <polygon
        points="40,4 76,40 40,76 4,40"
        fill="none"
        stroke="#06b6d4"
        strokeWidth="1.5"
      />
      <polygon
        points="40,16 64,40 40,64 16,40"
        fill="rgba(6,182,212,0.08)"
        stroke="#06b6d4"
        strokeWidth="1"
      />
    </svg>
  )
}

export function FloatingGrid({ size = 140, top, left, right, bottom, opacity = 0.1, delay = '0s' }) {
  const lines = []
  const step = 20
  for (let i = 0; i <= size; i += step) {
    lines.push(<line key={`h${i}`} x1="0" y1={i} x2={size} y2={i} stroke="#7c3aed" strokeWidth="0.8" />)
    lines.push(<line key={`v${i}`} x1={i} y1="0" x2={i} y2={size} stroke="#7c3aed" strokeWidth="0.8" />)
  }
  return (
    <svg
      width={size} height={size} viewBox={`0 0 ${size} ${size}`}
      style={{
        position: 'absolute', top, left, right, bottom,
        pointerEvents: 'none', zIndex: 0,
        animation: `floatSlow 9s ease-in-out ${delay} infinite`,
        opacity,
      }}
    >
      {lines}
    </svg>
  )
}

export function FloatingRings({ size = 100, top, left, right, bottom, opacity = 0.15, delay = '0s' }) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 100 100"
      style={{
        position: 'absolute', top, left, right, bottom,
        pointerEvents: 'none', zIndex: 0,
        animation: `float 6s ease-in-out ${delay} infinite`,
        opacity,
      }}
    >
      <circle cx="50" cy="50" r="45" fill="none" stroke="#a78bfa" strokeWidth="1" strokeDasharray="6 4" />
      <circle cx="50" cy="50" r="32" fill="none" stroke="#06b6d4" strokeWidth="1" strokeDasharray="4 6" />
      <circle cx="50" cy="50" r="18" fill="none" stroke="#7c3aed" strokeWidth="1.5" />
      <circle cx="50" cy="50" r="4"  fill="#7c3aed" opacity="0.6" />
    </svg>
  )
}

export function FloatingCircuit({ size = 160, top, left, right, bottom, opacity = 0.12, delay = '0s' }) {
  return (
    <svg
      width={size} height={size} viewBox="0 0 160 160"
      style={{
        position: 'absolute', top, left, right, bottom,
        pointerEvents: 'none', zIndex: 0,
        animation: `floatSlow 8s ease-in-out ${delay} infinite`,
        opacity,
      }}
    >
      <polyline points="10,80 40,80 40,40 80,40 80,10" fill="none" stroke="#06b6d4" strokeWidth="1.5" />
      <polyline points="80,150 80,120 120,120 120,80 150,80" fill="none" stroke="#7c3aed" strokeWidth="1.5" />
      <polyline points="10,120 40,120 40,150" fill="none" stroke="#a78bfa" strokeWidth="1" />
      <polyline points="120,10 120,40 150,40" fill="none" stroke="#06b6d4" strokeWidth="1" />
      {[[40,80],[80,40],[80,120],[120,80]].map(([cx,cy],i) => (
        <circle key={i} cx={cx} cy={cy} r="4" fill="none" stroke="#7c3aed" strokeWidth="1.5" />
      ))}
      {[[40,80],[80,40],[80,120],[120,80]].map(([cx,cy],i) => (
        <circle key={`d${i}`} cx={cx} cy={cy} r="2" fill="#7c3aed" />
      ))}
    </svg>
  )
}