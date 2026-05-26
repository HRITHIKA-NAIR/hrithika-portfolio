import React from 'react'

export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '40px 5%',
      textAlign: 'center',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <p style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 700,
          fontSize: '1rem',
          color: 'var(--text-primary)',
          marginBottom: '8px',
        }}>
          HDN <span style={{ color: 'var(--accent)' }}>| Portfolio</span>
        </p>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.82rem',
          color: 'var(--text-muted)',
        }}>
          © {new Date().getFullYear()} Hrithika Deepu Nair · Dubai, UAE
        </p>
      </div>
    </footer>
  )
}
