import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'

const ROLES = [
  'Game Developer',
  'Frontend Developer',
  'Web Developer',
  'App Developer',
  'Cybersecurity Enthusiast',
  'Graphic Designer',
  'Computer Graphics Artist',
]

export default function Hero() {
  const canvasRef = useRef(null)
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)

  // Typewriter effect
  useEffect(() => {
    const current = ROLES[roleIndex]
    let i = typing ? 0 : current.length
    const interval = setInterval(() => {
      if (typing) {
        i++
        setDisplayed(current.slice(0, i))
        if (i >= current.length) {
          clearInterval(interval)
          setTimeout(() => setTyping(false), 1800)
        }
      } else {
        i--
        setDisplayed(current.slice(0, i))
        if (i <= 0) {
          clearInterval(interval)
          setRoleIndex(prev => (prev + 1) % ROLES.length)
          setTyping(true)
        }
      }
    }, typing ? 65 : 35)
    return () => clearInterval(interval)
  }, [roleIndex, typing])

  // Three.js floating particles
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.setSize(canvas.offsetWidth, canvas.offsetHeight)

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(60, canvas.offsetWidth / canvas.offsetHeight, 0.1, 200)
    camera.position.z = 50

    // Particle system
    const count = 1200
    const positions = new Float32Array(count * 3)
    const colors = new Float32Array(count * 3)

    const palette = [
      new THREE.Color('#7c3aed'),
      new THREE.Color('#06b6d4'),
      new THREE.Color('#a78bfa'),
      new THREE.Color('#0ea5e9'),
    ]

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 120
      positions[i * 3 + 1] = (Math.random() - 0.5) * 80
      positions[i * 3 + 2] = (Math.random() - 0.5) * 60
      const col = palette[Math.floor(Math.random() * palette.length)]
      colors[i * 3] = col.r
      colors[i * 3 + 1] = col.g
      colors[i * 3 + 2] = col.b
    }

    const geometry = new THREE.BufferGeometry()
    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))
    geometry.setAttribute('color', new THREE.BufferAttribute(colors, 3))

    const material = new THREE.PointsMaterial({
      size: 0.35,
      vertexColors: true,
      transparent: true,
      opacity: 0.75,
      sizeAttenuation: true,
    })

    const particles = new THREE.Points(geometry, material)
    scene.add(particles)

    let animId
    const animate = () => {
      animId = requestAnimationFrame(animate)
      particles.rotation.y += 0.0007
      particles.rotation.x += 0.0002
      renderer.render(scene, camera)
    }
    animate()

    const handleResize = () => {
      const w = canvas.offsetWidth
      const h = canvas.offsetHeight
      renderer.setSize(w, h)
      camera.aspect = w / h
      camera.updateProjectionMatrix()
    }
    window.addEventListener('resize', handleResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', handleResize)
      renderer.dispose()
      geometry.dispose()
      material.dispose()
    }
  }, [])

  return (
    <section id="hero" style={{ position: 'relative', height: '100vh', overflow: 'hidden', display: 'flex', alignItems: 'center' }}>
      {/* Three.js canvas background */}
      <canvas
        ref={canvasRef}
        style={{
          position: 'absolute', inset: 0,
          width: '100%', height: '100%',
          zIndex: 0,
        }}
      />

      {/* Gradient overlay */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'radial-gradient(ellipse at 60% 50%, rgba(124,58,237,0.08) 0%, transparent 70%), radial-gradient(ellipse at 20% 80%, rgba(6,182,212,0.06) 0%, transparent 60%)',
      }} />

      {/* Content */}
      <div style={{
        position: 'relative', zIndex: 2,
        padding: '0 5%',
        maxWidth: '1200px',
        margin: '0 auto',
        width: '100%',
      }}>
        <p style={{
          fontFamily: 'var(--font-body)',
          fontSize: '0.8rem',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
          color: 'var(--accent-2)',
          marginBottom: '16px',
          animation: 'fadeUp 0.6s ease 0.1s both',
        }}>
          Welcome to my portfolio
        </p>

        <h1 style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 800,
          fontSize: 'clamp(2.4rem, 7vw, 5.5rem)',
          lineHeight: 1.05,
          color: 'var(--text-primary)',
          marginBottom: '12px',
          animation: 'fadeUp 0.6s ease 0.2s both',
        }}>
          Hi, I'm{' '}
          <span style={{ color: 'var(--accent)' }}>Hrithika</span>
          <br />
          Deepu Nair
        </h1>

        {/* Typewriter */}
        <div style={{
          fontFamily: 'var(--font-body)',
          fontSize: 'clamp(1rem, 2.5vw, 1.4rem)',
          color: 'var(--text-muted)',
          minHeight: '2rem',
          marginBottom: '36px',
          animation: 'fadeUp 0.6s ease 0.35s both',
        }}>
          <span style={{ color: 'var(--accent-2)' }}>{displayed}</span>
          <span style={{
            display: 'inline-block',
            width: '2px', height: '1.1em',
            background: 'var(--accent)',
            marginLeft: '3px',
            verticalAlign: 'middle',
            animation: 'blink 1s step-end infinite',
          }} />
        </div>

        <div style={{
          display: 'flex', gap: '16px', flexWrap: 'wrap',
          animation: 'fadeUp 0.6s ease 0.5s both',
        }}>
          <button
            onClick={() => document.querySelector('#projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn btn-primary"
          >
            View My Work
          </button>
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn btn-outline"
          >
            Get In Touch
          </button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: '32px',
        left: '50%', transform: 'translateX(-50%)',
        zIndex: 2, textAlign: 'center',
        animation: 'fadeUp 0.6s ease 0.8s both',
      }}>
        <div style={{
          width: '24px', height: '40px',
          border: '2px solid rgba(124,58,237,0.4)',
          borderRadius: '12px',
          margin: '0 auto',
          position: 'relative',
        }}>
          <div style={{
            width: '4px', height: '8px',
            background: 'var(--accent)',
            borderRadius: '2px',
            position: 'absolute',
            top: '6px', left: '50%',
            transform: 'translateX(-50%)',
            animation: 'scroll-dot 1.8s ease-in-out infinite',
          }} />
        </div>
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 1; }
          50% { opacity: 0; }
        }
        @keyframes scroll-dot {
          0% { top: 6px; opacity: 1; }
          80% { top: 22px; opacity: 0; }
          100% { top: 6px; opacity: 0; }
        }
      `}</style>
    </section>
  )
}
