import React from 'react'

// Multi-layer wave divider with seamless looping animation
// flip=true flips it vertically for variety between sections
export default function WaveSection({ flip = false }) {
  return (
    <div style={{
      position: 'relative',
      width: '100%',
      height: '100px',
      overflow: 'hidden',
      lineHeight: 0,
      transform: flip ? 'scaleY(-1)' : 'none',
      pointerEvents: 'none',
    }}>

      {/* Layer 1 — slowest, most opaque, purple — gives depth at back */}
      <svg viewBox="0 0 1440 100" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none"
        style={{
          position: 'absolute', bottom: 0,
          width: '300%', height: '100%',
          animation: 'waveScroll1 18s linear infinite',
          opacity: 0.18,
        }}>
        <path d="M0,50 C120,90 240,10 360,50 C480,90 600,10 720,50 C840,90 960,10 1080,50 C1200,90 1320,10 1440,50 L1440,100 L0,100 Z" fill="var(--accent)" />
      </svg>

      {/* Layer 2 — medium speed, cyan tint */}
      <svg viewBox="0 0 1440 100" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none"
        style={{
          position: 'absolute', bottom: 0,
          width: '300%', height: '100%',
          animation: 'waveScroll2 13s linear infinite',
          opacity: 0.12,
        }}>
        <path d="M0,60 C150,20 300,90 450,55 C600,20 750,85 900,55 C1050,20 1200,80 1350,55 C1380,45 1410,50 1440,55 L1440,100 L0,100 Z" fill="var(--accent-2)" />
      </svg>

      {/* Layer 3 — faster, lighter purple, sits on top */}
      <svg viewBox="0 0 1440 100" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="none"
        style={{
          position: 'absolute', bottom: 0,
          width: '300%', height: '100%',
          animation: 'waveScroll3 9s linear infinite',
          opacity: 0.09,
        }}>
        <path d="M0,40 C100,80 200,20 300,50 C400,80 500,15 600,45 C700,75 800,25 900,50 C1000,75 1100,20 1200,50 C1300,80 1380,30 1440,50 L1440,100 L0,100 Z" fill="#a78bfa" />
      </svg>

      {/* Layer 4 — blended bottom fill so wave fades into bg */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0,
        height: '40%',
        background: 'linear-gradient(to top, var(--bg-primary), transparent)',
        pointerEvents: 'none',
      }} />

      <style>{`
        @keyframes waveScroll1 {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        @keyframes waveScroll2 {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        @keyframes waveScroll3 {
          0%   { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
      `}</style>
    </div>
  )
}