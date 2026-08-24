import React, { useEffect, useRef } from 'react'

export default function InteractiveBackground() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationFrameId
    let mouse = { x: -1000, y: -1000, targetX: -1000, targetY: -1000 }

    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouse.targetX = e.clientX - rect.left
      mouse.targetY = e.clientY - rect.top
    }

    const handleMouseLeave = () => {
      mouse.targetX = -1000
      mouse.targetY = -1000
    }

    const resize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    window.addEventListener('resize', resize)
    window.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseleave', handleMouseLeave)
    resize()

    const spacing = 28
    const baseRadius = 1.2
    const maxRadius = 3.5
    const hoverDistance = 160

    const render = () => {
      // Smooth mouse movement
      mouse.x += (mouse.targetX - mouse.x) * 0.15
      mouse.y += (mouse.targetY - mouse.y) * 0.15

      ctx.clearRect(0, 0, canvas.width, canvas.height)

      const cols = Math.ceil(canvas.width / spacing) + 1
      const rows = Math.ceil(canvas.height / spacing) + 1

      for (let i = 0; i < cols; i++) {
        for (let j = 0; j < rows; j++) {
          const x = i * spacing
          const y = j * spacing

          const dx = mouse.x - x
          const dy = mouse.y - y
          const dist = Math.sqrt(dx * dx + dy * dy)

          let radius = baseRadius
          let alpha = 0.15
          let color = `rgba(148, 163, 184, ${alpha})`

          if (dist < hoverDistance) {
            const factor = 1 - dist / hoverDistance
            radius = baseRadius + (maxRadius - baseRadius) * factor
            alpha = 0.15 + 0.75 * factor

            // Glowing purple/indigo near mouse
            const r = Math.round(99 + (168 - 99) * factor)
            const g = Math.round(102 + (85 - 102) * factor)
            const b = Math.round(241 + (247 - 241) * factor)
            color = `rgba(${r}, ${g}, ${b}, ${alpha})`
          }

          ctx.beginPath()
          ctx.arc(x, y, radius, 0, Math.PI * 2)
          ctx.fillStyle = color
          ctx.fill()
        }
      }

      // Draw subtle mouse radial glow
      if (mouse.x > 0 && mouse.y > 0) {
        const gradient = ctx.createRadialGradient(
          mouse.x,
          mouse.y,
          0,
          mouse.x,
          mouse.y,
          300
        )
        gradient.addColorStop(0, 'rgba(99, 102, 241, 0.12)')
        gradient.addColorStop(0.5, 'rgba(124, 58, 237, 0.04)')
        gradient.addColorStop(1, 'rgba(11, 15, 25, 0)')

        ctx.fillStyle = gradient
        ctx.fillRect(0, 0, canvas.width, canvas.height)
      }

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
    />
  )
}
