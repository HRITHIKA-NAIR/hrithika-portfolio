import React from 'react'
import { GithubIcon, LinkIcon } from './Icons'

// Alternating badge colours — index 0,2,4... get purple, 1,3,5... get cyan
// The badge background is 80% opaque so it shows over any image
// Text is dark purple or dark teal so it reads clearly on the badge
const BADGE_STYLES = [
  {
    bg:   'rgba(124, 58, 237, 0.82)',   // purple
    text: '#2e0a6e',                     // dark purple text
  },
  {
    bg:   'rgba(6, 182, 212, 0.82)',    // cyan-teal
    text: '#064e5a',                     // dark teal text
  },
]

export default function ProjectCard({ project, index = 0 }) {
  const { title, subtitle, category, tags, description, image, github, live, highlight } = project
  const [imgHovered,  setImgHovered]  = React.useState(false)
  const [cardHovered, setCardHovered] = React.useState(false)
  const [lightbox,    setLightbox]    = React.useState(false)

  const badge = BADGE_STYLES[index % 2]

  React.useEffect(() => {
    if (!lightbox) return
    const onKey = (e) => { if (e.key === 'Escape') setLightbox(false) }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [lightbox])

  return (
    <>
      {/* LIGHTBOX */}
      {lightbox && image && (
        <div
          onClick={() => setLightbox(false)}
          style={{
            position: 'fixed', inset: 0, zIndex: 9000,
            background: 'var(--lightbox-bg)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            cursor: 'zoom-out',
            animation: 'lbFadeIn 0.25s ease',
          }}
        >
          <img
            src={image} alt={title}
            onClick={e => e.stopPropagation()}
            style={{
              maxWidth: '90vw', maxHeight: '80vh',
              minWidth: 'min(50vw, 90vw)',
              objectFit: 'contain', borderRadius: '12px',
              boxShadow: '0 32px 80px rgba(0,0,0,0.6)',
              cursor: 'default',
              animation: 'lbSlideIn 0.3s cubic-bezier(0.34,1.56,0.64,1)',
            }}
          />
          <div style={{
            position: 'absolute', top: '24px', right: '32px',
            color: 'var(--text-muted)',
            fontFamily: 'var(--font-body)', fontSize: '0.82rem',
          }}>
            Click outside or press Esc to close
          </div>
        </div>
      )}

      {/* CARD */}
      <div
        onMouseEnter={() => setCardHovered(true)}
        onMouseLeave={() => setCardHovered(false)}
        style={{
          background: 'var(--bg-card)',
          border: `1px solid ${cardHovered
            ? 'rgba(124,58,237,0.6)'
            : highlight ? 'rgba(124,58,237,0.4)' : 'var(--border)'}`,
          borderRadius: '16px',
          overflow: 'visible',
          transition: 'all 0.3s ease',
          display: 'flex', flexDirection: 'column',
          transform: cardHovered ? 'translateY(-6px)' : 'translateY(0)',
          boxShadow: cardHovered ? '0 16px 40px rgba(0,0,0,0.25)' : 'none',
          position: 'relative',
        }}
      >
        {/* IMAGE */}
        <div
          onMouseEnter={() => setImgHovered(true)}
          onMouseLeave={() => setImgHovered(false)}
          onClick={() => image && setLightbox(true)}
          style={{
            width: '100%', height: '180px',
            background: highlight
              ? 'linear-gradient(135deg, #1e1040 0%, #0f172a 100%)'
              : 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 100%)',
            borderRadius: '16px 16px 0 0',
            position: 'relative', overflow: 'hidden',
            cursor: image ? 'zoom-in' : 'default',
            zIndex: imgHovered ? 10 : 1,
          }}
        >
          <img
            src={image} alt={title}
            style={{
              width: '100%', height: '100%', objectFit: 'cover', display: 'block',
              transition: 'transform 0.4s cubic-bezier(0.34,1.56,0.64,1), filter 0.4s ease',
              transform: imgHovered ? 'scale(1.12)' : 'scale(1)',
              filter: imgHovered ? 'brightness(1.08)' : 'brightness(1)',
            }}
            onError={e => {
              e.target.style.display = 'none'
              e.target.parentElement.style.background = 'linear-gradient(135deg, #1e1040 0%, #0f172a 100%)'
            }}
          />

          {/* Expand icon on hover */}
          {imgHovered && image && (
            <div style={{
              position: 'absolute', inset: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              background: 'rgba(0,0,0,0.28)',
            }}>
              <div style={{
                width: '48px', height: '48px',
                background: 'rgba(124,58,237,0.85)',
                borderRadius: '50%',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                boxShadow: '0 4px 20px rgba(124,58,237,0.5)',
              }}>
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none"
                  stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15 3 21 3 21 9" />
                  <polyline points="9 21 3 21 3 15" />
                  <line x1="21" y1="3" x2="14" y2="10" />
                  <line x1="3" y1="21" x2="10" y2="14" />
                </svg>
              </div>
            </div>
          )}

          {/* Category badge — alternating colours, 80%+ opaque, dark text */}
          <span style={{
            position: 'absolute', top: '12px', right: '12px',
            background: badge.bg,
            color: badge.text,
            fontSize: '0.7rem',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            padding: '4px 10px',
            borderRadius: '20px',
            letterSpacing: '0.05em',
            zIndex: 2,
            pointerEvents: 'none',
            // Subtle border matching the text colour for extra crispness
            border: `1px solid ${badge.text}33`,
            backdropFilter: 'none',
          }}>
            {category}
          </span>
        </div>

        {/* CONTENT */}
        <div style={{
          padding: '24px', flexGrow: 1,
          display: 'flex', flexDirection: 'column', gap: '12px',
          borderRadius: '0 0 16px 16px',
          background: 'var(--bg-card)',
        }}>
          <div>
            <h3 style={{
              fontFamily: 'var(--font-display)', fontWeight: 700,
              fontSize: '1.05rem', color: 'var(--text-primary)', marginBottom: '4px',
            }}>
              {title}
            </h3>
            <p style={{
              fontFamily: 'var(--font-body)', fontSize: '0.8rem',
              color: 'var(--accent-2)', letterSpacing: '0.03em',
            }}>
              {subtitle}
            </p>
          </div>

          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '0.88rem',
            color: 'var(--text-muted)', lineHeight: 1.65, flexGrow: 1,
          }}>
            {description}
          </p>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
            {tags.map(tag => (
              <span key={tag} style={{
                background: 'rgba(124,58,237,0.08)',
                border: '1px solid rgba(124,58,237,0.15)',
                color: 'var(--text-muted)', fontSize: '0.72rem',
                fontFamily: 'var(--font-body)', padding: '3px 10px', borderRadius: '20px',
              }}>
                {tag}
              </span>
            ))}
          </div>

          {(github || live) && (
            <div style={{ display: 'flex', gap: '10px', paddingTop: '4px', flexWrap: 'wrap' }}>
              {github && (
                <a href={github} target="_blank" rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '7px',
                    fontSize: '0.82rem', fontFamily: 'var(--font-body)',
                    color: 'var(--text-muted)', textDecoration: 'none',
                    border: '1px solid var(--border)', padding: '6px 14px',
                    borderRadius: '6px', transition: 'all 0.2s ease',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.color = 'var(--text-primary)'; e.currentTarget.style.borderColor = 'var(--border-hover)' }}
                  onMouseLeave={e => { e.currentTarget.style.color = 'var(--text-muted)'; e.currentTarget.style.borderColor = 'var(--border)' }}
                >
                  <GithubIcon size={15} />
                  GitHub
                </a>
              )}
              {live && (
                <a href={live} target="_blank" rel="noopener noreferrer"
                  style={{
                    display: 'inline-flex', alignItems: 'center', gap: '7px',
                    fontSize: '0.82rem', fontFamily: 'var(--font-body)',
                    color: 'white', textDecoration: 'none',
                    background: 'var(--accent)', padding: '6px 14px',
                    borderRadius: '6px', transition: 'background 0.2s ease',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = '#6d28d9'}
                  onMouseLeave={e => e.currentTarget.style.background = 'var(--accent)'}
                >
                  <LinkIcon size={14} />
                  Live Demo
                </a>
              )}
            </div>
          )}
        </div>
      </div>
    </>
  )
}