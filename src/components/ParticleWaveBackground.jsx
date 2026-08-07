import React, { useEffect, useRef } from 'react'

export default function ParticleWaveBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')

    let W = window.innerWidth
    let H = window.innerHeight
    canvas.width  = W
    canvas.height = H

    const isLight = () => document.documentElement.classList.contains('light')

    const mouse = { x: -9999, y: -9999 }
    const onMouseMove  = (e) => { mouse.x = e.clientX; mouse.y = e.clientY }
    const onMouseLeave = ()  => { mouse.x = -9999; mouse.y = -9999 }
    window.addEventListener('mousemove',  onMouseMove)
    window.addEventListener('mouseleave', onMouseLeave)

    const REPEL_RADIUS = 120
    const REPEL_FORCE  = 4.0

    const SCATTER_COUNT = 600
    const scatterPts    = []

    for (let i = 0; i < SCATTER_COUNT; i++) {
      // Each particle has a fixed natural drift velocity it always wants to move at
      const naturalVx = (Math.random() - 0.5) * 0.35
      const naturalVy = (Math.random() - 0.5) * 0.28
      scatterPts.push({
        x:        Math.random() * W,
        y:        Math.random() * H,
        vx:       naturalVx,
        vy:       naturalVy,
        // Store natural velocity — particle always returns to this drift
        naturalVx,
        naturalVy,
        sz:       0.8 + Math.random() * 2.0,
        alpha:    0.18 + Math.random() * 0.45,
      })
    }

    let animId

    const draw = () => {
      ctx.clearRect(0, 0, W, H)
      const light = isLight()

      scatterPts.forEach(p => {
        const dx   = p.x - mouse.x
        const dy   = p.y - mouse.y
        const dist = Math.sqrt(dx * dx + dy * dy)

        if (dist < REPEL_RADIUS && dist > 0) {
          // Push away from cursor
          const force = (REPEL_RADIUS - dist) / REPEL_RADIUS
          const angle = Math.atan2(dy, dx)
          p.vx += Math.cos(angle) * force * REPEL_FORCE
          p.vy += Math.sin(angle) * force * REPEL_FORCE
        }

        // Move
        p.x += p.vx
        p.y += p.vy

        // Gently pull velocity back toward the natural drift — not to zero
        // This means after repulsion the particle eases back into its
        // original floating movement rather than stopping dead
        p.vx += (p.naturalVx - p.vx) * 0.03
        p.vy += (p.naturalVy - p.vy) * 0.03

        // Wrap edges
        if (p.x < -20)  p.x = W + 20
        if (p.x > W+20) p.x = -20
        if (p.y < -20)  p.y = H + 20
        if (p.y > H+20) p.y = -20

        // Brightness boost near cursor
        const nearCursor = dist < REPEL_RADIUS
        const aBoost  = nearCursor ? 1.4 : 1.0
        const szBoost = nearCursor ? 1.3 : 1.0

        const a   = Math.min(p.alpha * (light ? 0.35 : 1.0) * aBoost, 1)
        const sz  = p.sz * szBoost
        const col = light ? `rgba(100,50,200` : `rgba(180,140,255`

        const grd = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, sz * 4)
        grd.addColorStop(0, `${col},${a.toFixed(2)})`)
        grd.addColorStop(1, `${col},0)`)
        ctx.beginPath()
        ctx.arc(p.x, p.y, sz * 4, 0, Math.PI * 2)
        ctx.fillStyle = grd
        ctx.fill()

        ctx.beginPath()
        ctx.arc(p.x, p.y, sz, 0, Math.PI * 2)
        ctx.fillStyle = `${col},${Math.min(a * 1.8, 1).toFixed(2)})`
        ctx.fill()
      })

      animId = requestAnimationFrame(draw)
    }

    draw()

    const onResize = () => {
      W = window.innerWidth
      H = window.innerHeight
      canvas.width  = W
      canvas.height = H
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', onResize)
      window.removeEventListener('mousemove',  onMouseMove)
      window.removeEventListener('mouseleave', onMouseLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'fixed',
        top: 0, left: 0,
        width: '100%', height: '100%',
        zIndex: -1,
        pointerEvents: 'none',
        opacity: 1,
      }}
    />
  )
}