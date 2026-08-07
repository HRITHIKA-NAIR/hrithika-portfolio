import React, { useState, useEffect } from 'react'

const SunIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="5" />
    <line x1="12" y1="1"  x2="12" y2="3" />
    <line x1="12" y1="21" x2="12" y2="23" />
    <line x1="4.22" y1="4.22"  x2="5.64" y2="5.64" />
    <line x1="18.36" y1="18.36" x2="19.78" y2="19.78" />
    <line x1="1"  y1="12" x2="3"  y2="12" />
    <line x1="21" y1="12" x2="23" y2="12" />
    <line x1="4.22" y1="19.78" x2="5.64" y2="18.36" />
    <line x1="18.36" y1="5.64" x2="19.78" y2="4.22" />
  </svg>
)

const MoonIcon = () => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
)

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(true)

  useEffect(() => {
    document.documentElement.classList.toggle('light', !isDark)
  }, [isDark])

  return (
    <div style={{
      position: 'fixed',
      top: '20px',
      left: '50%',
      transform: 'translateX(-50%)',   // true center
      zIndex: 1100,
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    }}>
      <span style={{
        fontSize: '0.68rem',
        fontFamily: 'var(--font-body)',
        color: 'var(--text-muted)',
        letterSpacing: '0.08em',
        userSelect: 'none',
        whiteSpace: 'nowrap',
      }}>
        {isDark ? 'Dark' : 'Light'}
      </span>

      <div
        onClick={() => setIsDark(p => !p)}
        role="button"
        aria-label="Toggle dark/light mode"
        style={{
          width: '52px', height: '28px',
          borderRadius: '14px',
          background: isDark ? 'rgba(124,58,237,0.3)' : 'rgba(109,40,217,0.15)',
          border: `1px solid ${isDark ? 'rgba(124,58,237,0.5)' : 'rgba(109,40,217,0.35)'}`,
          cursor: 'pointer',
          position: 'relative',
          transition: 'background 0.4s ease, border-color 0.4s ease',
          backdropFilter: 'blur(8px)',
          flexShrink: 0,
        }}
      >
        <div style={{
          position: 'absolute',
          top: '50%',
          transform: 'translateY(-50%)',
          left: isDark ? '4px' : 'calc(100% - 26px)',
          width: '22px', height: '22px',
          borderRadius: '50%',
          background: isDark
            ? 'linear-gradient(135deg, #7c3aed, #a78bfa)'
            : 'linear-gradient(135deg, #4c1d95, #6d28d9)',
          transition: 'left 0.35s cubic-bezier(0.34, 1.56, 0.64, 1), background 0.4s ease',
          boxShadow: isDark ? '0 2px 8px rgba(124,58,237,0.6)' : '0 2px 8px rgba(76,29,149,0.5)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          color: 'white',
        }}>
          {isDark ? <MoonIcon /> : <SunIcon />}
        </div>
      </div>
    </div>
  )
}