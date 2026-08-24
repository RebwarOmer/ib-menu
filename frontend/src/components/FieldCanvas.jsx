import React, { useEffect, useRef } from 'react'

export default function FieldCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const field = canvasRef.current
    if (!field) return

    const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const DPR = () => Math.min(window.devicePixelRatio || 1, 2)

    // Pointer state for mouse interaction
    const ptr = { x: -9999, y: -9999, sx: -9999, sy: -9999, active: 0, target: 0 }
    const handlePointerMove = (e) => {
      ptr.x = e.clientX
      ptr.y = e.clientY
      ptr.target = 1
    }
    const handlePointerLeave = () => {
      ptr.target = 0
    }
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerleave', handlePointerLeave, { passive: true })

    const f = field.getContext('2d')
    let W = 0
    let H = 0
    const FOCAL = 780

    function resizeField() {
      W = window.innerWidth
      H = window.innerHeight
      const d = DPR()
      field.width = Math.round(W * d)
      field.height = Math.round(H * d)
      f.setTransform(d, 0, 0, d, 0, 0)
    }
    resizeField()
    window.addEventListener('resize', resizeField)

    // Wider 3D Burger Particle Layout
    const cores = []
    let id = 0

    // 1. Sesame Seeds (Top Bun)
    const seeds = [
      { lx: -22, ly: -58 },
      { lx: -7, ly: -62 },
      { lx: 7, ly: -62 },
      { lx: 22, ly: -58 }
    ]
    seeds.forEach(s => {
      cores.push({
        i: id++,
        type: 'seed',
        lx: s.lx,
        ly: s.ly,
        color: '#faf9f5',
        glow: 'rgba(255, 255, 255, 0.85)',
        r: 4.5,
        ph: id * 0.4
      })
    })

    // 2. Wider Top Bun Dome
    const topBun = [
      { lx: -48, ly: -40 },
      { lx: -28, ly: -48 },
      { lx: 0, ly: -52 },
      { lx: 28, ly: -48 },
      { lx: 48, ly: -40 },
      // Bun base line
      { lx: -50, ly: -30 },
      { lx: -25, ly: -30 },
      { lx: 0, ly: -30 },
      { lx: 25, ly: -30 },
      { lx: 50, ly: -30 }
    ]
    topBun.forEach(b => {
      cores.push({
        i: id++,
        type: 'bun',
        lx: b.lx,
        ly: b.ly,
        color: '#e59e38',
        glow: 'rgba(229, 158, 56, 0.5)',
        r: 8.5,
        ph: id * 0.4
      })
    })

    // 3. Wider Wavy Lettuce Layer
    const lettuce = [
      { lx: -52, ly: -14 },
      { lx: -32, ly: -10 },
      { lx: -12, ly: -15 },
      { lx: 8, ly: -10 },
      { lx: 28, ly: -15 },
      { lx: 48, ly: -11 }
    ]
    lettuce.forEach(l => {
      cores.push({
        i: id++,
        type: 'lettuce',
        lx: l.lx,
        ly: l.ly,
        color: '#84cc16',
        glow: 'rgba(132, 204, 22, 0.6)',
        r: 7.5,
        ph: id * 0.4
      })
    })

    // 4. Wider Patty Layer
    const patty = [
      { lx: -50, ly: 5 },
      { lx: -25, ly: 5 },
      { lx: 0, ly: 5 },
      { lx: 25, ly: 5 },
      { lx: 50, ly: 5 }
    ]
    patty.forEach(p => {
      cores.push({
        i: id++,
        type: 'patty',
        lx: p.lx,
        ly: p.ly,
        color: '#d97706',
        glow: 'rgba(217, 119, 6, 0.6)',
        r: 8.5,
        ph: id * 0.4
      })
    })

    // 5. Wider Bottom Bun / Cheese (Gold Yellow + Drips)
    const bottomBun = [
      { lx: -48, ly: 22 },
      { lx: -24, ly: 22 },
      { lx: 0, ly: 22 },
      { lx: 24, ly: 22 },
      { lx: 48, ly: 22 },
      // Drips
      { lx: -30, ly: 34 },
      { lx: -4, ly: 38 },
      { lx: 24, ly: 32 }
    ]
    bottomBun.forEach(b => {
      cores.push({
        i: id++,
        type: 'cheese',
        lx: b.lx,
        ly: b.ly,
        color: '#f59e0b',
        glow: 'rgba(245, 158, 11, 0.6)',
        r: 8,
        ph: id * 0.4
      })
    })

    // Initialize core positions
    cores.forEach(c => {
      c.x = c.lx
      c.y = c.ly
      c.z = 0
      c.vx = c.vy = c.vz = 0
    })

    // Ambient dust
    const DUST_COUNT = W < 768 ? 30 : 60
    const dust = []
    for (let k = 0; k < DUST_COUNT; k++) {
      dust.push({
        x: (Math.random() - 0.5) * W * 1.5,
        y: (Math.random() - 0.5) * H * 1.5,
        z: Math.random() * 800 - 300,
        vx: (Math.random() - 0.5) * 0.15,
        vy: (Math.random() - 0.5) * 0.15,
        vz: (Math.random() - 0.5) * 0.15,
        r: 0.8 + Math.random() * 1.2,
      })
    }

    function project(p) {
      const s = FOCAL / (FOCAL + p.z)
      return { x: W / 2 + p.x * s, y: H / 2 + p.y * s, s }
    }

    let animFrameId = null

    function stepField(t) {
      f.clearRect(0, 0, W, H)

      // Find logo anchor position in hero
      const anchor = document.getElementById('logoAnchor')
      let ax = W / 2
      let ay = H / 2 - 120
      if (anchor) {
        const r = anchor.getBoundingClientRect()
        ax = r.left + r.width / 2
        ay = r.top + r.height / 2
      }

      ptr.sx += (ptr.x - ptr.sx) * 0.12
      ptr.sy += (ptr.y - ptr.sy) * 0.12
      ptr.active += (ptr.target - ptr.active) * 0.08

      // Update 3D Burger Balls
      for (const c of cores) {
        // Floating 3D sway
        const swayX = Math.sin(t * 0.001 + c.ph) * 2
        const swayY = Math.cos(t * 0.0009 + c.ph * 1.3) * 2
        const swayZ = Math.sin(t * 0.0007 + c.ph * 1.8) * 10

        let targetX = (ax - W / 2) + c.lx + swayX
        let targetY = (ay - H / 2) + c.ly + swayY
        let targetZ = 0 + swayZ

        // Mouse hover: layers expand slightly apart on hover
        if (ptr.active > 0.01) {
          const s = FOCAL / (FOCAL + c.z)
          const pwx = (ptr.sx - W / 2) / s
          const pwy = (ptr.sy - H / 2) / s
          const dx = c.x - pwx
          const dy = c.y - pwy
          const d = Math.hypot(dx, dy) || 1
          const R = 160
          if (d < R) {
            const fVal = 1 - d / R
            const push = fVal * fVal * ptr.active * 35
            targetX += (dx / d) * push
            targetY += (dy / d) * push
            targetZ -= fVal * fVal * ptr.active * 20
            c.hover = Math.max(c.hover || 0, fVal * ptr.active)
          }
        }
        c.hover = (c.hover || 0) * 0.88

        c.vx += (targetX - c.x) * 0.06
        c.vy += (targetY - c.y) * 0.06
        c.vz += (targetZ - c.z) * 0.06

        c.vx *= 0.85
        c.vy *= 0.85
        c.vz *= 0.85

        c.x += c.vx
        c.y += c.vy
        c.z += c.vz
      }

      // Update dust
      for (const p of dust) {
        p.x += p.vx
        p.y += p.vy
        p.z += p.vz

        if (p.z < -300) p.z = 600
        if (p.z > 600) p.z = -300
        const lim = W / 2 + 200
        if (p.x > lim) p.x = -lim
        if (p.x < -lim) p.x = lim
        if (p.y > H / 2 + 200) p.y = -(H / 2 + 200)
        if (p.y < -(H / 2 + 200)) p.y = H / 2 + 200
      }

      // Render dust
      f.globalCompositeOperation = 'lighter'
      for (const p of dust) {
        if (p.z <= -FOCAL + 10) continue
        const q = project(p)
        if (q.x < -60 || q.x > W + 60 || q.y < -60 || q.y > H + 60) continue
        const a = Math.max(0, Math.min(1, q.s * 0.5)) * 0.3
        f.fillStyle = `rgba(229, 158, 56, ${a})`
        f.beginPath()
        f.arc(q.x, q.y, Math.max(0.35, p.r * q.s), 0, Math.PI * 2)
        f.fill()
      }

      // Render connecting lines within burger layers
      f.lineWidth = 1
      for (let i = 0; i < cores.length; i++) {
        for (let j = i + 1; j < cores.length; j++) {
          if (cores[i].type === cores[j].type) {
            const A = project(cores[i])
            const B = project(cores[j])
            const d = Math.hypot(A.x - B.x, A.y - B.y)
            if (d > 42) continue
            const a = (1 - d / 42) * 0.45
            f.strokeStyle = cores[i].glow.replace(/[\d\.]+\)$/, `${a})`)
            f.beginPath()
            f.moveTo(A.x, A.y)
            f.lineTo(B.x, B.y)
            f.stroke()
          }
        }
      }

      f.globalCompositeOperation = 'source-over'

      // Render 3D Burger Balls
      const sorted = cores.slice().sort((a, b) => b.z - a.z)
      for (const c of sorted) {
        const q = project(c)
        const rad = Math.max(2, c.r * q.s)
        const depthA = Math.max(0.3, Math.min(1, q.s * 0.95))

        // Glow halo
        f.globalCompositeOperation = 'lighter'
        const glowR = rad * 3.2
        const gl = f.createRadialGradient(q.x, q.y, 0, q.x, q.y, glowR)
        gl.addColorStop(0, c.glow.replace(/[\d\.]+\)$/, `${0.4 * depthA})`))
        gl.addColorStop(1, 'rgba(0,0,0,0)')
        f.fillStyle = gl
        f.beginPath()
        f.arc(q.x, q.y, glowR, 0, Math.PI * 2)
        f.fill()
        f.globalCompositeOperation = 'source-over'

        // Solid core
        f.globalAlpha = depthA
        f.fillStyle = c.color
        f.beginPath()
        f.arc(q.x, q.y, rad, 0, Math.PI * 2)
        f.fill()
        f.globalAlpha = 1
      }
    }

    let last = 0
    const loop = (t) => {
      if (!REDUCED || last === 0) {
        stepField(t)
        last = t
      }
      animFrameId = requestAnimationFrame(loop)
    }
    animFrameId = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerleave', handlePointerLeave)
      window.removeEventListener('resize', resizeField)
      if (animFrameId) cancelAnimationFrame(animFrameId)
    }
  }, [])

  return (
    <canvas
      id="fieldCanvas"
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-10"
    />
  )
}
