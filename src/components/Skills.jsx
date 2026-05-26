import React from 'react'
import { skills } from '../data/skills'

const categoryColors = {
  Language: '#7c3aed',
  Web:      '#06b6d4',
  Game:     '#f59e0b',
  '3D':     '#10b981',
  Mobile:   '#ec4899',
  Tool:     '#94a3b8',
  Design:   '#f97316',
}

const grouped = skills.reduce((acc, skill) => {
  if (!acc[skill.category]) acc[skill.category] = []
  acc[skill.category].push(skill)
  return acc
}, {})

function SkillCircle({ skill, color }) {
  const [hovered, setHovered] = React.useState(false)

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '10px',
        cursor: 'default',
      }}
    >
      <div
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        style={{
          width: '80px',
          height: '80px',
          borderRadius: '50%',
          background: hovered
            ? `radial-gradient(circle at 35% 35%, rgba(255,255,255,0.18), rgba(255,255,255,0.04))`
            : 'rgba(255,255,255,0.04)',
          border: `2px solid ${hovered ? color : 'rgba(255,255,255,0.1)'}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transition: 'all 0.3s ease',
          transform: hovered
            ? 'translateY(-6px) scale(1.08)'
            : 'translateY(0) scale(1)',
          boxShadow: hovered
            ? `0 8px 24px ${color}55, inset 0 1px 0 rgba(255,255,255,0.15), inset -2px -2px 6px rgba(0,0,0,0.4)`
            : 'inset 0 1px 0 rgba(255,255,255,0.06)',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {/* Shine spot — makes it look like a 3D sphere */}
        {hovered && (
          <div style={{
            position: 'absolute',
            top: '10px',
            left: '14px',
            width: '18px',
            height: '12px',
            background: 'rgba(255,255,255,0.25)',
            borderRadius: '50%',
            filter: 'blur(4px)',
            pointerEvents: 'none',
          }} />
        )}

        <img
          src={skill.icon}
          alt={skill.name}
          style={{
            width: '40px',
            height: '40px',
            objectFit: 'contain',
            transition: 'transform 0.3s ease',
            transform: hovered ? 'scale(1.1)' : 'scale(1)',
          }}
          onError={e => {
            // Fallback if image missing — shows first 2 letters
            e.target.style.display = 'none'
            e.target.parentElement.querySelector('.fallback-text').style.display = 'flex'
          }}
        />
        <span
          className="fallback-text"
          style={{
            display: 'none',
            width: '40px',
            height: '40px',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '0.75rem',
            fontWeight: 700,
            color: color,
            fontFamily: 'var(--font-display)',
            textAlign: 'center',
          }}
        >
          {skill.name.slice(0, 2).toUpperCase()}
        </span>
      </div>

      <span style={{
        fontFamily: 'var(--font-body)',
        fontSize: '0.75rem',
        fontWeight: 500,
        color: hovered ? 'var(--text-primary)' : 'var(--text-muted)',
        textAlign: 'center',
        transition: 'color 0.3s ease',
        maxWidth: '80px',
        lineHeight: 1.3,
      }}>
        {skill.name}
      </span>
    </div>
  )
}

export default function Skills() {
  return (
    <section id="skills" style={{ padding: '100px 5%' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <p className="section-label">What I Work With</p>
        <h2 className="section-title">Tech Stack.</h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '48px' }}>
          {Object.entries(grouped).map(([category, items]) => (
            <div key={category}>
              <h3 style={{
                fontFamily: 'var(--font-body)',
                fontSize: '0.75rem',
                fontWeight: 500,
                letterSpacing: '0.15em',
                textTransform: 'uppercase',
                color: categoryColors[category] || 'var(--accent-2)',
                marginBottom: '24px',
              }}>
                {category}
              </h3>
              <div style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '28px',
              }}>
                {items.map(skill => (
                  <SkillCircle
                    key={skill.name}
                    skill={skill}
                    color={categoryColors[skill.category] || '#7c3aed'}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}