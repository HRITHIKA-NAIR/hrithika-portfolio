import React, { useRef, useState, useEffect, useCallback } from 'react'
import { skills } from '../data/skills'
import { UnityIcon, UnrealIcon } from './Icons'

const categoryColors = {
  Language: '#7c3aed',
  Web:      '#06b6d4',
  Game:     '#f59e0b',
  '3D':     '#10b981',
  Mobile:   '#ec4899',
  Tool:     '#94a3b8',
  Design:   '#f97316',
}

const categoryOrder = ['Language', 'Web', 'Game', '3D', 'Mobile', 'Tool', 'Design']

const flatSkills = []
categoryOrder.forEach(cat => {
  skills.filter(s => s.category === cat)
        .forEach((s, i) => flatSkills.push({ ...s, isFirst: i === 0 }))
})

function SkillCircle({ skill, color, isCenter, onHover }) {
  const [hovered, setHovered] = useState(false)
  const active = hovered || isCenter

  const handleMouseEnter = () => {
    setHovered(true)
    onHover(skill.category)   // update heading on hover
  }
  const handleMouseLeave = () => {
    setHovered(false)
  }

  return (
    <div style={{
      display: 'flex', flexDirection: 'column',
      alignItems: 'center', gap: '12px',
      cursor: 'default', flexShrink: 0,
    }}>
      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        style={{
          width: '100px', height: '100px',
          borderRadius: '50%',
          // Circle border visible in both modes:
          // dark mode: light grey border | light mode: dark grey border
          background: active
            ? `radial-gradient(circle at 35% 35%, rgba(255,255,255,0.22), rgba(255,255,255,0.05))`
            : 'transparent',
          border: active
            ? `2px solid ${color}`
            : '2px solid var(--skill-circle-border)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'all 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
          transform: active ? 'translateY(-10px) scale(1.15)' : 'translateY(0) scale(1)',
          boxShadow: active
            ? `0 12px 32px ${color}66, inset 0 1px 0 rgba(255,255,255,0.2)`
            : 'none',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        {active && (
          <div style={{
            position: 'absolute', top: '12px', left: '18px',
            width: '22px', height: '14px',
            background: 'rgba(255,255,255,0.28)',
            borderRadius: '50%', filter: 'blur(5px)',
            pointerEvents: 'none',
          }} />
        )}
        {skill.svgIcon ? (
          // SVG component — auto colour via var(--text-primary)
          // Unity and Unreal use this so they show black in light mode
          <div style={{ transform: active ? 'scale(1.12)' : 'scale(1)', transition: 'transform 0.3s ease' }}>
            {skill.svgIcon === 'UnityIcon'  && <UnityIcon  size={52} />}
            {skill.svgIcon === 'UnrealIcon' && <UnrealIcon size={52} />}
          </div>
        ) : (
          <img
            src={skill.icon}
            alt={skill.name}
            style={{
              width: '52px', height: '52px', objectFit: 'contain',
              transition: 'transform 0.3s ease',
              transform: active ? 'scale(1.12)' : 'scale(1)',
            }}
          />
        )}
      </div>

      <span style={{
        fontFamily: 'var(--font-body)', fontSize: '0.82rem', fontWeight: 500,
        color: active ? 'var(--text-primary)' : 'var(--text-muted)',
        textAlign: 'center', transition: 'color 0.3s ease',
        maxWidth: '100px', lineHeight: 1.3,
      }}>
        {skill.name}
      </span>
    </div>
  )
}

export default function Skills() {
  const scrollRef     = useRef(null)
  const [activeCategory, setActiveCategory] = useState('Language')
  const [isDragging, setIsDragging]         = useState(false)
  const dragStart   = useRef(0)
  const scrollStart = useRef(0)
  const [centerIdx, setCenterIdx]           = useState(0)

  // Update category when scroll center changes
  const onScroll = useCallback(() => {
    const el = scrollRef.current
    if (!el) return
    const containerCenter = el.scrollLeft + el.offsetWidth / 2
    const children = Array.from(el.querySelectorAll('.skill-item'))
    let closest = 0, minDist = Infinity
    children.forEach((child, i) => {
      const dist = Math.abs(child.offsetLeft + child.offsetWidth / 2 - containerCenter)
      if (dist < minDist) { minDist = dist; closest = i }
    })
    setCenterIdx(closest)
    const cat = flatSkills[closest]?.category
    if (cat) setActiveCategory(cat)
  }, [])

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [onScroll])

  const scrollBy = (dir) => {
    scrollRef.current?.scrollBy({ left: dir * 140, behavior: 'smooth' })
  }

  const onMouseDown = (e) => { setIsDragging(true); dragStart.current = e.pageX; scrollStart.current = scrollRef.current.scrollLeft }
  const onMouseMove = (e) => { if (!isDragging) return; scrollRef.current.scrollLeft = scrollStart.current - (e.pageX - dragStart.current) }
  const onMouseUp   = () => setIsDragging(false)
  const onTouchStart = (e) => { dragStart.current = e.touches[0].pageX; scrollStart.current = scrollRef.current.scrollLeft }
  const onTouchMove  = (e) => { scrollRef.current.scrollLeft = scrollStart.current - (e.touches[0].pageX - dragStart.current) }

  // Called by SkillCircle on hover — changes heading immediately
  const handleSkillHover = (category) => {
    setActiveCategory(category)
  }

  const color = categoryColors[activeCategory] || '#7c3aed'

  return (
    <section id="skills" style={{ padding: '100px 0' }}>
      {/* CSS variable for circle border — light grey in dark, dark grey in light */}
      <style>{`
        :root      { --skill-circle-border: rgba(200,200,200,0.25); }
        :root.light { --skill-circle-border: rgba(80,80,80,0.35); }
      `}</style>

      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 5%' }}>
        <p className="section-label">What I Work With</p>
        <h2 className="section-title" style={{ marginBottom: '8px' }}>
          Tech Stack —{' '}
          <span style={{ color, transition: 'color 0.3s ease', fontStyle: 'italic' }}>
            {activeCategory}
          </span>
        </h2>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '0.82rem', color: 'var(--text-muted)', marginBottom: '40px' }}>
          Hover, drag, or use arrows to explore
        </p>
      </div>

      <div style={{ position: 'relative' }}>
        {/* Left arrow */}
        <button onClick={() => scrollBy(-3)} aria-label="Scroll left"
          style={{
            position: 'absolute', left: '12px', top: '45%',
            transform: 'translateY(-50%)', zIndex: 10,
            width: '44px', height: '44px', borderRadius: '50%',
            background: 'var(--bg-card)',
            border: `1px solid ${color}`,
            color, fontSize: '1.4rem', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.2s ease',
            boxShadow: `0 4px 16px ${color}33`,
          }}
          onMouseEnter={e => { e.currentTarget.style.background = color; e.currentTarget.style.color = 'white' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'var(--bg-card)'; e.currentTarget.style.color = color }}
        >‹</button>

        {/* Scrollable track */}
        <div
          ref={scrollRef}
          onMouseDown={onMouseDown} onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}    onMouseLeave={onMouseUp}
          onTouchStart={onTouchStart} onTouchMove={onTouchMove}
          style={{
            display: 'flex', gap: '32px',
            overflowX: 'auto', overflowY: 'visible',
            scrollbarWidth: 'none', msOverflowStyle: 'none',
            padding: '40px 80px',
            cursor: isDragging ? 'grabbing' : 'grab',
            userSelect: 'none',
            scrollSnapType: 'x mandatory',
          }}
        >
          <style>{`.skill-scroll::-webkit-scrollbar{display:none}`}</style>
          {flatSkills.map((skill, i) => (
            <div key={`${skill.category}-${skill.name}`}
              className="skill-item"
              style={{ scrollSnapAlign: 'center' }}>
              <SkillCircle
                skill={skill}
                color={categoryColors[skill.category] || '#7c3aed'}
                isCenter={centerIdx === i}
                onHover={handleSkillHover}
              />
            </div>
          ))}
        </div>

        {/* Right arrow */}
        <button onClick={() => scrollBy(3)} aria-label="Scroll right"
          style={{
            position: 'absolute', right: '12px', top: '45%',
            transform: 'translateY(-50%)', zIndex: 10,
            width: '44px', height: '44px', borderRadius: '50%',
            background: 'var(--bg-card)',
            border: `1px solid ${color}`,
            color, fontSize: '1.4rem', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            transition: 'all 0.2s ease',
            boxShadow: `0 4px 16px ${color}33`,
          }}
          onMouseEnter={e => { e.currentTarget.style.background = color; e.currentTarget.style.color = 'white' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'var(--bg-card)'; e.currentTarget.style.color = color }}
        >›</button>

        {/* Category dot indicators */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '8px', marginTop: '24px' }}>
          {categoryOrder.map(cat => (
            <div key={cat} title={cat}
              style={{
                width: activeCategory === cat ? '24px' : '8px',
                height: '8px', borderRadius: '4px',
                background: activeCategory === cat ? categoryColors[cat] : 'rgba(150,150,150,0.25)',
                transition: 'all 0.4s ease', cursor: 'pointer',
              }}
              onClick={() => {
                const idx = flatSkills.findIndex(s => s.category === cat)
                const children = Array.from(scrollRef.current.querySelectorAll('.skill-item'))
                children[idx]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' })
              }}
            />
          ))}
        </div>
      </div>
    </section>
  )
}