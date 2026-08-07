import React, { useState, useEffect } from 'react'

const navLinks = [
  { label: 'About',    href: '#about'    },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact',  href: '#contact'  },
]

const CV_PATH = '/hrithika-portfolio/cv/Hrithika Deepu Nair - ATS RESUME.pdf'

export default function Navbar() {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (href) => {
    setMenuOpen(false)
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav style={{
      position: 'fixed',
      top: 0, left: 0, right: 0,
      zIndex: 1000,
      padding: '0 5%',
      height: '68px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      // KEY CHANGE: use --nav-bg which is white-tinted in light mode
      background: scrolled ? 'var(--nav-bg)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--border)' : 'none',
      transition: 'all 0.35s ease',
    }}>

      {/* Logo */}
      <span style={{
        fontFamily: 'var(--font-display)',
        fontWeight: 700,
        fontSize: '1.1rem',
        color: 'var(--text-primary)',
        letterSpacing: '0.02em',
      }}>
        HDN <span style={{ color: 'var(--accent)' }}>| Portfolio</span>
      </span>

      {/* Desktop nav */}
      <div className="desktop-nav" style={{ display: 'flex', alignItems: 'center', gap: '32px' }}>
        {navLinks.map(link => (
          <button
            key={link.label}
            onClick={() => handleNav(link.href)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              color: 'var(--text-muted)',
              fontFamily: 'var(--font-body)',
              fontSize: '0.9rem', fontWeight: 500,
              transition: 'color 0.2s ease',
              padding: '4px 0',
            }}
            onMouseEnter={e => e.target.style.color = 'var(--text-primary)'}
            onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
          >
            {link.label}
          </button>
        ))}

        <a
          href={CV_PATH}
          download="Hrithika Deepu Nair - ATS RESUME.pdf"
          style={{
            padding: '8px 20px',
            background: 'var(--accent)',
            color: 'white',
            borderRadius: '6px',
            fontFamily: 'var(--font-body)',
            fontSize: '0.88rem',
            fontWeight: 500,
            textDecoration: 'none',
            transition: 'background 0.2s ease, transform 0.2s ease',
            display: 'inline-block',
          }}
          onMouseEnter={e => { e.target.style.background = '#6d28d9'; e.target.style.transform = 'translateY(-1px)' }}
          onMouseLeave={e => { e.target.style.background = 'var(--accent)'; e.target.style.transform = 'translateY(0)' }}
        >
          Download CV
        </a>
      </div>

      {/* Mobile hamburger */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        className="mobile-menu-btn"
        style={{
          background: 'none', border: 'none', cursor: 'pointer',
          color: 'var(--text-primary)', fontSize: '1.5rem',
          display: 'none',
        }}
        aria-label="Toggle menu"
      >
        {menuOpen ? '✕' : '☰'}
      </button>

      {/* Mobile dropdown */}
      {menuOpen && (
        <div style={{
          position: 'absolute',
          top: '68px', left: 0, right: 0,
          background: 'var(--nav-bg)',
          backdropFilter: 'blur(16px)',
          borderBottom: '1px solid var(--border)',
          padding: '24px 5%',
          display: 'flex',
          flexDirection: 'column',
          gap: '20px',
        }}>
          {navLinks.map(link => (
            <button
              key={link.label}
              onClick={() => handleNav(link.href)}
              style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: 'var(--text-muted)',
                fontFamily: 'var(--font-body)',
                fontSize: '1rem', textAlign: 'left',
              }}
            >
              {link.label}
            </button>
          ))}
          <a
            href={CV_PATH}
            download="Hrithika Deepu Nair - ATS RESUME.pdf"
            style={{
              padding: '10px 20px',
              background: 'var(--accent)',
              color: 'white',
              borderRadius: '6px',
              textDecoration: 'none',
              textAlign: 'center',
            }}
          >
            Download CV
          </a>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-menu-btn { display: block !important; }
        }
      `}</style>
    </nav>
  )
}