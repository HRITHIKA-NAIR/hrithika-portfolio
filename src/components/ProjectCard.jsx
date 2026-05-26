import React from 'react'

export default function ProjectCard({ project }) {
  const { title, subtitle, category, tags, description, image, github, live, highlight } = project
  const [imgHovered, setImgHovered] = React.useState(false)
  const [cardHovered, setCardHovered] = React.useState(false)

  return (
    <div
      onMouseEnter={() => setCardHovered(true)}
      onMouseLeave={() => setCardHovered(false)}
      style={{
        background: 'var(--bg-card)',
        border: `1px solid ${cardHovered ? 'rgba(124,58,237,0.6)' : highlight ? 'rgba(124,58,237,0.4)' : 'var(--border)'}`,
        borderRadius: '16px',
        overflow: 'visible',
        transition: 'all 0.3s ease',
        display: 'flex',
        flexDirection: 'column',
        transform: cardHovered ? 'translateY(-6px)' : 'translateY(0)',
        boxShadow: cardHovered ? '0 16px 40px rgba(0,0,0,0.35)' : 'none',
        position: 'relative',
      }}
    >
      {/* IMAGE AREA */}
      <div
        onMouseEnter={() => setImgHovered(true)}
        onMouseLeave={() => setImgHovered(false)}
        style={{
          width: '100%',
          height: '180px',
          background: highlight
            ? 'linear-gradient(135deg, #1e1040 0%, #0f172a 100%)'
            : 'linear-gradient(135deg, #0f0f1a 0%, #1a1a2e 100%)',
          borderRadius: '16px 16px 0 0',
          position: 'relative',
          overflow: 'hidden',
          cursor: 'zoom-in',
          zIndex: imgHovered ? 10 : 1,
        }}
      >
        <img
          src={image}
          alt={title}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            transition: 'transform 0.4s cubic-bezier(0.34, 1.56, 0.64, 1), filter 0.4s ease',
            transform: imgHovered ? 'scale(1.12)' : 'scale(1)',
            filter: imgHovered ? 'brightness(1.08)' : 'brightness(1)',
            transformOrigin: 'center center',
          }}
          onError={e => {
            e.target.style.display = 'none'
            e.target.parentElement.style.background = 'linear-gradient(135deg, #1e1040 0%, #0f172a 100%)'
          }}
        />

        {/* Category badge */}
        <span style={{
          position: 'absolute',
          top: '12px',
          right: '12px',
          background: 'rgba(124,58,237,0.25)',
          border: '1px solid rgba(124,58,237,0.4)',
          color: '#a78bfa',
          fontSize: '0.7rem',
          fontFamily: 'var(--font-body)',
          fontWeight: 500,
          padding: '4px 10px',
          borderRadius: '20px',
          letterSpacing: '0.05em',
          zIndex: 2,
          pointerEvents: 'none',
        }}>
          {category}
        </span>
      </div>

      {/* CONTENT AREA */}
      <div style={{
        padding: '24px',
        flexGrow: 1,
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        borderRadius: '0 0 16px 16px',
        background: 'var(--bg-card)',
      }}>

        {/* Title + subtitle */}
        <div>
          <h3 style={{
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '1.1rem',
            color: 'var(--text-primary)',
            marginBottom: '4px',
          }}>
            {title}
          </h3>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '0.8rem',
            color: 'var(--accent-2)',
            letterSpacing: '0.03em',
          }}>
            {subtitle}
          </p>
        </div>

        {/* Description */}
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.88rem',
          color: 'var(--text-muted)',
          lineHeight: 1.65,
          flexGrow: 1,
        }}>
          {description}
        </p>

        {/* Tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
          {tags.map(tag => (
            <span key={tag} style={{
              background: 'rgba(255,255,255,0.05)',
              border: '1px solid rgba(255,255,255,0.08)',
              color: 'var(--text-muted)',
              fontSize: '0.72rem',
              fontFamily: 'var(--font-body)',
              padding: '3px 10px',
              borderRadius: '20px',
            }}>
              {tag}
            </span>
          ))}
        </div>

        {/* LINKS */}
        {(github || live) && (
          <div style={{ display: 'flex', gap: '10px', paddingTop: '4px', flexWrap: 'wrap' }}>

            {/* GitHub button */}
            {github && (
              <a
                href={github}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                  fontSize: '0.82rem',
                  fontFamily: 'var(--font-body)',
                  color: 'var(--text-muted)',
                  textDecoration: 'none',
                  border: '1px solid var(--border)',
                  padding: '6px 14px',
                  borderRadius: '6px',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.color = 'var(--text-primary)'
                  e.currentTarget.style.borderColor = 'var(--border-hover)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.color = 'var(--text-muted)'
                  e.currentTarget.style.borderColor = 'var(--border)'
                }}
              >
                <img
                  src="/images/icons/github.png"
                  alt="github"
                  style={{
                    width: '15px',
                    height: '15px',
                    objectFit: 'contain',
                    opacity: 0.75,
                  }}
                />
                GitHub
              </a>
            )}

            {/* Live / itch.io button */}
            {live && (
              <a
                href={live}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '7px',
                  fontSize: '0.82rem',
                  fontFamily: 'var(--font-body)',
                  color: 'white',
                  textDecoration: 'none',
                  background: 'var(--accent)',
                  padding: '6px 14px',
                  borderRadius: '6px',
                  transition: 'background 0.2s ease',
                }}
                onMouseEnter={e => e.currentTarget.style.background = '#6d28d9'}
                onMouseLeave={e => e.currentTarget.style.background = 'var(--accent)'}
              >
                <img
                  src="/images/icons/link.png"
                  alt="live"
                  style={{
                    width: '14px',
                    height: '14px',
                    objectFit: 'contain',
                    opacity: 0.9,
                  }}
                />
                Live Demo
              </a>
            )}

          </div>
        )}
      </div>
    </div>
  )
}