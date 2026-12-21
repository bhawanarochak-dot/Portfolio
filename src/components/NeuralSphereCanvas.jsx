import { useEffect, useRef } from 'react'

export const NeuralSphereCanvas = () => {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId

    const width = (canvas.width = 560)
    const height = (canvas.height = 560)
    const numNodes = 95
    const radius = 210
    const goldenRatio = (1 + Math.sqrt(5)) / 2

    // Generate evenly distributed 3D points on a Fibonacci sphere
    const baseNodes = Array.from({ length: numNodes }, (_, i) => {
      const theta = (2 * Math.PI * i) / goldenRatio
      const phi = Math.acos(1 - (2 * (i + 0.5)) / numNodes)
      return {
        x: radius * Math.cos(theta) * Math.sin(phi),
        y: radius * Math.sin(theta) * Math.sin(phi),
        z: radius * Math.cos(phi),
        isAccent: i % 4 === 0,
      }
    })

    let angleY = 0
    let angleX = 0.25

    const render = () => {
      ctx.clearRect(0, 0, width, height)

      // Soft ambient radial glow behind her shoulders
      const halo = ctx.createRadialGradient(
        width / 2,
        height / 2,
        20,
        width / 2,
        height / 2,
        radius * 1.15
      )
      halo.addColorStop(0, 'rgba(56, 189, 248, 0.16)')
      halo.addColorStop(0.55, 'rgba(129, 140, 248, 0.08)')
      halo.addColorStop(1, 'rgba(7, 11, 20, 0)')
      ctx.fillStyle = halo
      ctx.fillRect(0, 0, width, height)

      angleY += 0.0035

      const cosY = Math.cos(angleY)
      const sinY = Math.sin(angleY)
      const cosX = Math.cos(angleX)
      const sinX = Math.sin(angleX)

      // Rotate and project 3D points to 2D
      const projected = baseNodes.map((node) => {
        const x1 = node.x * cosY - node.z * sinY
        const z1 = node.z * cosY + node.x * sinY
        const y2 = node.y * cosX - z1 * sinX
        const z2 = z1 * cosX + node.y * sinX

        const fov = 500
        const scale = fov / (fov + z2)

        return {
          x: width / 2 + x1 * scale,
          y: height / 2 + y2 * scale,
          z: z2,
          scale,
          isAccent: node.isAccent,
        }
      })

      // Draw glowing neural connections between nearby 3D nodes
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].x - projected[j].x
          const dy = projected[i].y - projected[j].y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < 78) {
            const depthAlpha = Math.max(0.04, (projected[i].scale - 0.65) * 0.45)
            const distAlpha = 1 - dist / 78
            ctx.beginPath()
            ctx.moveTo(projected[i].x, projected[i].y)
            ctx.lineTo(projected[j].x, projected[j].y)
            ctx.strokeStyle = projected[i].isAccent
              ? `rgba(129, 140, 248, ${depthAlpha * distAlpha})`
              : `rgba(56, 189, 248, ${depthAlpha * distAlpha})`
            ctx.lineWidth = 1
            ctx.stroke()
          }
        }
      }

      // Draw glowing 3D nodes
      projected.forEach((p) => {
        const alpha = Math.min(0.95, Math.max(0.15, (p.scale - 0.6) * 1.1))
        ctx.beginPath()
        ctx.arc(p.x, p.y, (p.isAccent ? 2.8 : 2) * p.scale, 0, Math.PI * 2)
        ctx.fillStyle = p.isAccent
          ? `rgba(167, 139, 250, ${alpha})`
          : `rgba(56, 189, 248, ${alpha})`
        ctx.fill()
      })

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => cancelAnimationFrame(animationFrameId)
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none select-none w-[440px] h-[440px] md:w-[540px] md:h-[540px]"
    />
  )
}
