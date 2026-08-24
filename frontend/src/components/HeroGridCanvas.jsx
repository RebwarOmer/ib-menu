import React, { useEffect, useRef } from 'react'

export default function HeroGridCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const gridCanvas = canvasRef.current
    if (!gridCanvas) return

    const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const DPR = () => Math.min(window.devicePixelRatio || 1, 2)

    // Warm Golden Amber Palette matching Burger Logo
    const palette = { accent: '#f59e0b', bright: '#fbbf24', contrast: '#faf9f5', dotRGB: '250,249,245' }

    const ptr = { x: -9999, y: -9999, sx: -9999, sy: -9999, active: 0, target: 0 }
    const handlePointerMove = (e) => {
      ptr.x = e.clientX
      ptr.y = e.clientY
      ptr.target = 1
    }
    const handlePointerLeave = () => {
      ptr.target = 0
    }
    const handleBlur = () => {
      ptr.target = 0
    }
    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    window.addEventListener('pointerleave', handlePointerLeave, { passive: true })
    window.addEventListener('blur', handleBlur)

    const g = gridCanvas.getContext('2d')
    let W = 0
    let H = 0
    let cols = 0
    let rows = 0
    const SP = 34
    const R = 190

    // Warm Amber & Green background lights matching burger logo colors
    const lights = [
      { ox: 0.22, oy: 0.3, r: 340, a: 0.25, sx: 0.00021, sy: 0.00013, ax: 0.2, ay: 0.16, ph: 0, rgb: '245,158,11' },
      { ox: 0.78, oy: 0.26, r: 300, a: 0.2, sx: 0.00016, sy: 0.00023, ax: 0.16, ay: 0.2, ph: 2.1, rgb: '217,119,6' },
      { ox: 0.5, oy: 0.78, r: 380, a: 0.18, sx: 0.00012, sy: 0.00018, ax: 0.24, ay: 0.12, ph: 4.2, rgb: '132,204,22' },
    ]

    let drift = []
    function buildDrift() {
      drift = new Array(cols * rows)
      for (let i = 0; i < drift.length; i++) {
        drift[i] = { ox: 0, oy: 0, vx: 0, vy: 0, life: 0, fade: 1 }
      }
    }

    function resizeGrid() {
      const rect = gridCanvas.getBoundingClientRect()
      W = rect.width || window.innerWidth
      H = rect.height || window.innerHeight
      const d = DPR()
      gridCanvas.width = Math.round(W * d)
      gridCanvas.height = Math.round(H * d)
      g.setTransform(d, 0, 0, d, 0, 0)
      cols = Math.ceil(W / SP) + 2
      rows = Math.ceil(H / SP) + 2
      buildDrift()
    }
    resizeGrid()
    window.addEventListener('resize', resizeGrid)

    let animFrameId = null

    function drawGrid(t) {
      g.clearRect(0, 0, W, H)

      g.globalCompositeOperation = 'lighter'
      for (const L of lights) {
        const lx = (L.ox + Math.sin(t * L.sx + L.ph) * L.ax) * W
        const ly = (L.oy + Math.cos(t * L.sy + L.ph) * L.ay) * H
        const breathe = 1 + Math.sin(t * 0.0004 + L.ph) * 0.14
        const rad = L.r * breathe
        const grd = g.createRadialGradient(lx, ly, 0, lx, ly, rad)
        grd.addColorStop(0, `rgba(${L.rgb},${L.a})`)
        grd.addColorStop(0.45, `rgba(${L.rgb},${L.a * 0.34})`)
        grd.addColorStop(1, `rgba(${L.rgb},0)`)
        g.fillStyle = grd
        g.beginPath()
        g.arc(lx, ly, rad, 0, 6.2832)
        g.fill()
      }
      g.globalCompositeOperation = 'source-over'

      if (ptr.sx < -1000) {
        ptr.sx = ptr.x
        ptr.sy = ptr.y
      }
      ptr.sx += (ptr.x - ptr.sx) * 0.16
      ptr.sy += (ptr.y - ptr.sy) * 0.16
      ptr.active += (ptr.target - ptr.active) * 0.08

      const rect = gridCanvas.getBoundingClientRect()
      const px = ptr.sx - rect.left
      const py = ptr.sy - rect.top
      const [dr, dg, db] = palette.dotRGB.split(',').map(Number)

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const bx = i * SP
          const by = j * SP
          const di = i * rows + j
          const st = drift[di] || (drift[di] = { ox: 0, oy: 0, vx: 0, vy: 0, life: 0, fade: 1 })

          st.vx += -st.ox * 0.045
          st.vy += -st.oy * 0.045
          st.life = Math.max(0, st.life - 0.045)
          st.fade = Math.min(1, st.fade + 0.05)

          const dmp = 0.8
          st.vx *= dmp
          st.vy *= dmp
          st.ox += st.vx
          st.oy += st.vy

          if (Math.abs(st.ox) < 0.3 && Math.abs(st.oy) < 0.3 && Math.abs(st.vx) < 0.05 && Math.abs(st.vy) < 0.05) {
            st.ox = 0
            st.oy = 0
            st.vx = 0
            st.vy = 0
            st.life = 0
          }

          const wave = Math.sin(bx * 0.011 + t * 0.0009) * Math.cos(by * 0.013 - t * 0.0007)
          const wave2 = Math.sin((bx + by) * 0.006 - t * 0.0012)
          const life = 0.5 + wave * 0.32 + wave2 * 0.18

          let x = bx + wave * 2.2 + st.ox
          let y = by + wave2 * 2.2 + st.oy
          let size = 1.05 + life * 0.5
          let alpha = 0.16 + life * 0.12
          let accent = 0

          if (ptr.active > 0.01) {
            const ddx = px - bx
            const ddy = py - by
            const d2 = ddx * ddx + ddy * ddy
            if (d2 < R * R) {
              const d = Math.sqrt(d2) || 1
              const fVal = 1 - d / R
              const fall = fVal * fVal * ptr.active
              const pull = fall * 16
              x += (ddx / d) * pull
              y += (ddy / d) * pull
              size += fall * 3.4
              alpha += fall * 0.75
              accent = Math.max(accent, fall)
            }
          }

          if (accent > 0.02) {
            const hr = size * 4.5
            const halo = g.createRadialGradient(x, y, 0, x, y, hr)
            halo.addColorStop(0, `rgba(245,158,11,${0.5 * accent})`)
            halo.addColorStop(1, 'rgba(245,158,11,0)')
            g.fillStyle = halo
            g.beginPath()
            g.arc(x, y, hr, 0, 6.2832)
            g.fill()

            const mr = Math.round(dr + (245 - dr) * accent)
            const mg = Math.round(dg + (158 - dg) * accent)
            const mb = Math.round(db + (11 - db) * accent)
            g.fillStyle = `rgba(${mr},${mg},${mb},${Math.min(alpha, 0.95)})`
          } else {
            g.fillStyle = `rgba(${dr},${dg},${db},${alpha})`
          }
          g.beginPath()
          g.arc(x, y, size, 0, 6.2832)
          g.fill()
        }
      }
    }

    let last = 0
    const loop = (t) => {
      if (!REDUCED || last === 0) {
        drawGrid(t)
        last = t
      }
      animFrameId = requestAnimationFrame(loop)
    }
    animFrameId = requestAnimationFrame(loop)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      window.removeEventListener('pointerleave', handlePointerLeave)
      window.removeEventListener('blur', handleBlur)
      window.removeEventListener('resize', resizeGrid)
      if (animFrameId) cancelAnimationFrame(animFrameId)
    }
  }, [])

  return <canvas className="fixed inset-0 w-full h-full pointer-events-none z-0" ref={canvasRef} />
}
