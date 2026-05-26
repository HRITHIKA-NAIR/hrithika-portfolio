import React from 'react'

const categories = [
  {
    icon: '/images/categories/game-dev.png',
    title: 'Game Developer',
    desc: 'Unity, C#, Unreal Engine, PyGame',
    color: '#7c3aed',
  },
  {
    icon: '/images/categories/frontend.png',
    title: 'Frontend Developer',
    desc: 'React, JavaScript, HTML, CSS/SCSS',
    color: '#06b6d4',
  },
  {
    icon: '/images/categories/web-dev.png',
    title: 'Web Developer',
    desc: 'Bootstrap, Phaser, Responsive Design',
    color: '#7c3aed',
  },
  {
    icon: '/images/categories/app-dev.png',
    title: 'App Developer',
    desc: 'Flutter, Dart, Android Studio',
    color: '#06b6d4',
  },
  {
    icon: '/images/categories/cybersecurity.png',
    title: 'Cybersecurity',
    desc: 'Cisco IT Essentials, Cybersecurity Foundations',
    color: '#7c3aed',
  },
]

function CategoryCard({ cat }) {
  const [hovered, setHovered] = React.useState(false)

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: hovered ? 'var(--bg-card-hover)' : 'var(--bg-card)',
        border: `1px solid ${hovered ? cat.color : 'var(--border)'}`,
        borderRadius: '16px',
        padding: '32px 20px 24px',
        textAlign: 'center',
        transition: 'all 0.3s ease',
        cursor: 'default',
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        boxShadow: hovered ? `0 16px 40px rgba(0,0,0,0.35)` : 'none',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '14px',
      }}
    >
      {/* Icon container — pops out on hover */}
      <div style={{
        width: '80px',
        height: '80px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        transition: 'transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1)',
        transform: hovered ? 'translateY(-10px) scale(1.18)' : 'translateY(0) scale(1)',
        filter: hovered ? `drop-shadow(0 12px 20px ${cat.color}88)` : 'none',
      }}>
        <img
          src={cat.icon}
          alt={cat.title}
          style={{
            width: '72px',
            height: '72px',
            objectFit: 'contain',
          }}
          onError={e => {
            // Fallback emoji if image missing
            e.target.style.display = 'none'
            e.target.nextSibling.style.display = 'flex'
          }}
        />
        {/* Fallback if no image yet */}
        <div style={{
          display: 'none',
          width: '72px',
          height: '72px',
          fontSize: '2.4rem',
          alignItems: 'center',
          justifyContent: 'center',
        }}>
          {cat.title === 'Game Developer' ? '🎮' :
           cat.title === 'Frontend Developer' ? '💻' :
           cat.title === 'Web Developer' ? '🌐' :
           cat.title === 'App Developer' ? '📱' : '🔐'}
        </div>
      </div>

      <h3 style={{
        fontFamily: 'var(--font-display)',
        fontWeight: 700,
        fontSize: '0.95rem',
        color: hovered ? 'var(--text-primary)' : 'var(--text-primary)',
        lineHeight: 1.3,
      }}>
        {cat.title}
      </h3>

      <p style={{
        fontFamily: 'var(--font-body)',
        fontSize: '0.8rem',
        color: 'var(--text-muted)',
        lineHeight: 1.5,
      }}>
        {cat.desc}
      </p>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" style={{ padding: '100px 5%' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <p className="section-label">Introduction</p>
        <h2 className="section-title">Overview.</h2>

        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'clamp(0.95rem, 2vw, 1.1rem)',
          color: 'var(--text-muted)',
          lineHeight: 1.8,
          maxWidth: '720px',
          marginBottom: '60px',
        }}>
          I'm a Software Engineering postgraduate student at Heriot-Watt University, Dubai,
          with a strong foundation in game development, web technologies, and mobile applications.
          I work across Unity, React, Flutter, and Python, applying both technical skills and
          creative problem-solving to build interactive and assistive systems. I'm currently
          seeking internship or graduate roles where I can contribute to meaningful software
          or game development projects.
        </p>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
          gap: '20px',
        }}>
          {categories.map((cat, i) => (
            <CategoryCard key={i} cat={cat} />
          ))}
        </div>
      </div>
    </section>
  )
}