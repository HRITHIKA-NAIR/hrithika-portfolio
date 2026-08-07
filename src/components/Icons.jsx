import React from 'react'

// All icons use var(--text-primary) so they are:
// white in dark mode, near-black in light mode automatically

export function GithubIcon({ size = 16 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="var(--text-primary)"
      xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
      <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57
        0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695
        -.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99
        .105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225
        -.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405
        c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225
        0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3
        0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z" />
    </svg>
  )
}

export function LinkIcon({ size = 15 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
      style={{ flexShrink: 0 }}>
      <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
      <polyline points="15 3 21 3 21 9" />
      <line x1="10" y1="14" x2="21" y2="3" />
    </svg>
  )
}

export function EmailIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="var(--text-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      style={{ flexShrink: 0 }}>
      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
      <polyline points="22,6 12,13 2,6" />
    </svg>
  )
}

export function LinkedInIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="var(--text-primary)"
      xmlns="http://www.w3.org/2000/svg" style={{ flexShrink: 0 }}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136
        1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85
        3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065
        2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771
        C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227
        24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
    </svg>
  )
}

export function LocationIcon({ size = 20 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none"
      stroke="var(--text-primary)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
      style={{ flexShrink: 0 }}>
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  )
}

// Unity SVG — black in light mode, white in dark mode via var(--text-primary)
export function UnityIcon({ size = 52 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="var(--text-primary)"
      xmlns="http://www.w3.org/2000/svg">
      <path d="M12.9 2.3L19.7 6.3C20.3 6.6 20.6 7.3 20.6 8V16C20.6 16.7 20.2 17.4 19.7
        17.7L12.9 21.7C12.3 22 11.6 22 11 21.7L4.3 17.7C3.7 17.4 3.4 16.7 3.4 16V8C3.4
        7.3 3.8 6.6 4.3 6.3L11.1 2.3C11.7 2 12.3 2 12.9 2.3ZM12 4.2L6.4 7.5L9.2 9.1L14.8
        5.8L12 4.2ZM5.4 9.1V15.6L8.2 14V7.5L5.4 9.1ZM18.6 9.1L15.8 7.5V14L18.6 15.6V9.1ZM12
        11.5L9.2 9.9V13.2L12 14.8V11.5ZM14.8 18.2L12 19.8L9.2 18.2L12 16.6L14.8 18.2Z" />
    </svg>
  )
}

// Unreal Engine SVG — black in light mode, white in dark mode
export function UnrealIcon({ size = 52 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="var(--text-primary)"
      xmlns="http://www.w3.org/2000/svg">
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm0
        2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2zm0 2C7.582
        4 4 7.582 4 12s3.582 8 8 8 8-3.582 8-8-3.582-8-8-8zm-.5 2h1.8c2.9 0 4.7 1.5
        4.7 4.1 0 1.7-.9 3-2.4 3.7l2.6 4.2h-2.3l-2.3-3.8H9.5v3.8H7.5V6h4zm-.5 1.7v4h2
        c1.5 0 2.5-.8 2.5-2s-1-2-2.5-2h-2z" />
    </svg>
  )
}