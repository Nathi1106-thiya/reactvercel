import React, { useEffect, useRef } from 'react'
import { useTheme } from '../context/ThemeContext'

/**
 * Ultra-fast procedural space backgrounds using offscreen canvas sprite caching.
 * Zero external photos/images, instant Dark <-> White switching, silky 60fps.
 *
 * Dark Mode:  Gargantua-style rotating Black Hole centered behind glassy cards.
 * White Mode: Bright blue & white photorealistic Milky Way Galaxy rotating in the
 *             upper-right corner — cached onto an offscreen sprite for 1-draw-call speed.
 */
const SpaceBackground = () => {
  const { isDark } = useTheme()
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d', { alpha: false })
    if (!ctx) return

    let animationId
    let width = 0
    let height = 0

    // Seeded pseudo-random for deterministic layout
    let seed = 42
    const rand = () => {
      seed = (seed * 16807) % 2147483647
      return (seed - 1) / 2147483646
    }

    const makeOffscreen = (w, h) => {
      const c = document.createElement('canvas')
      c.width = Math.max(1, Math.ceil(w))
      c.height = Math.max(1, Math.ceil(h))
      return c
    }

    // Offscreen caches rebuilt only on resize or theme switch
    let staticBg = null
    let mwSprite = null
    let stars = []
    let diskParticles = []
    let archRipples = []
    let meteors = []
    let meteorCooldown = 140

    const buildDarkAssets = () => {
      const isMobile = width < 640
      const cx = width * 0.5
      const cy = height * 0.58
      const R = Math.min(width, height) * (isMobile ? 0.19 : 0.165)

      // 1. Pre-render deep space gradient + dust + black hole ambient aura
      staticBg = makeOffscreen(width, height)
      const bg = staticBg.getContext('2d')

      const sky = bg.createRadialGradient(cx, cy, R * 0.5, cx, cy, Math.max(width, height) * 0.95)
      sky.addColorStop(0, '#130c09')
      sky.addColorStop(0.28, '#08070d')
      sky.addColorStop(0.62, '#03040a')
      sky.addColorStop(1, '#000002')
      bg.fillStyle = sky
      bg.fillRect(0, 0, width, height)

      // Milky dust specks
      for (let i = 0; i < 120; i++) {
        bg.fillStyle = `rgba(226, 232, 240, ${0.08 + rand() * 0.16})`
        bg.beginPath()
        bg.arc(rand() * width, rand() * height, 0.5 + rand() * 1.6, 0, Math.PI * 2)
        bg.fill()
      }

      // Outer golden ambient aura baked once
      bg.save()
      bg.translate(cx, cy)
      bg.rotate(-0.22)
      const outerAura = bg.createRadialGradient(0, 0, R * 0.95, 0, 0, R * 4.5)
      outerAura.addColorStop(0, 'rgba(253, 224, 130, 0.48)')
      outerAura.addColorStop(0.24, 'rgba(217, 119, 6, 0.24)')
      outerAura.addColorStop(0.55, 'rgba(124, 45, 18, 0.08)')
      outerAura.addColorStop(1, 'rgba(0, 0, 0, 0)')
      bg.fillStyle = outerAura
      bg.beginPath()
      bg.arc(0, 0, R * 4.5, 0, Math.PI * 2)
      bg.fill()
      bg.restore()

      // Top/bottom readability fade baked once
      const topFade = bg.createLinearGradient(0, 0, 0, 90)
      topFade.addColorStop(0, 'rgba(0,0,0,0.52)')
      topFade.addColorStop(1, 'rgba(0,0,0,0)')
      bg.fillStyle = topFade
      bg.fillRect(0, 0, width, 90)

      // 2. Gravitationally lensed stars (static positions pre-computed!)
      const starColors = ['255,255,255', '219,234,254', '254,243,199', '224,242,254', '253,230,138']
      const count = Math.min(220, Math.floor((width * height) / 6000))
      stars = []
      for (let i = 0; i < count; i++) {
        const sx = rand() * width
        const sy = rand() * height
        const dx = sx - cx
        const dy = sy - cy
        const dist = Math.hypot(dx, dy) || 1
        if (dist < R * 1.05) continue
        const lens = Math.min(R * 0.9, (R * R * 1.15) / dist) * 0.6
        stars.push({
          x: sx + (dx / dist) * lens,
          y: sy + (dy / dist) * lens,
          r: i % 14 === 0 ? 1.7 + rand() * 1.2 : 0.45 + rand() * 1.1,
          alpha: 0.38 + rand() * 0.62,
          speed: 0.8 + rand() * 1.8,
          phase: rand() * Math.PI * 2,
          color: starColors[i % starColors.length],
          isBright: i % 14 === 0,
        })
      }

      // 3. Keplerian accretion disk streaks
      diskParticles = Array.from({ length: 260 }, (_, i) => {
        const t = Math.pow(rand(), 1.45)
        const rNorm = 1.16 + t * 2.5
        return {
          rNorm,
          speed: (0.85 / Math.pow(rNorm, 1.35)) * (0.88 + rand() * 0.24),
          angle: rand() * Math.PI * 2,
          thickness: (0.7 + rand() * 1.9) * (rNorm < 1.8 ? 0.9 : 1.15),
          arcSpan: 0.2 + rand() * (rNorm < 1.9 ? 0.5 : 0.72),
          brightness: (1 - t * 0.72) * (0.48 + rand() * 0.52),
          yJitter: (rand() - 0.5) * 0.14 * rNorm,
          hueShift: rand(),
          isHot: i % 6 === 0,
        }
      })

      archRipples = Array.from({ length: 38 }, (_, i) => ({
        angle: rand() * Math.PI * 2,
        speed: 0.45 + rand() * 0.55,
        rOffset: 1.03 + rand() * 0.56,
        span: 0.3 + rand() * 0.5,
        width: 0.8 + rand() * 1.8,
        alpha: 0.2 + rand() * 0.46,
        isUpper: i % 3 !== 0,
      }))
    }

    const buildLightAssets = () => {
      const isMobile = width < 640
      const gRadius = Math.max(width, height) * (isMobile ? 0.36 : 0.29)

      // 1. Pre-render glacial bright white-blue sky once
      staticBg = makeOffscreen(width, height)
      const bg = staticBg.getContext('2d')

      const sky = bg.createLinearGradient(0, 0, width, height)
      sky.addColorStop(0, '#f8fbff')
      sky.addColorStop(0.45, '#eaf2fc')
      sky.addColorStop(1, '#dce8f8')
      bg.fillStyle = sky
      bg.fillRect(0, 0, width, height)

      const softGlow = bg.createRadialGradient(
        width * 0.12,
        height * 0.85,
        20,
        width * 0.12,
        height * 0.85,
        Math.max(width, height) * 0.65
      )
      softGlow.addColorStop(0, 'rgba(255, 255, 255, 0.96)')
      softGlow.addColorStop(0.5, 'rgba(186, 230, 253, 0.3)')
      softGlow.addColorStop(1, 'rgba(224, 242, 254, 0)')
      bg.fillStyle = softGlow
      bg.fillRect(0, 0, width, height)

      // Small background twinkle stars
      const lightColors = ['29,78,216', '2,132,199', '30,58,138', '56,189,248']
      stars = Array.from({ length: Math.min(95, Math.floor((width * height) / 13000)) }, (_, i) => ({
        x: rand() * width,
        y: rand() * height,
        r: i % 12 === 0 ? 1.8 + rand() * 1.1 : 0.55 + rand() * 1.0,
        alpha: 0.28 + rand() * 0.42,
        speed: 0.8 + rand() * 1.6,
        phase: rand() * Math.PI * 2,
        color: lightColors[i % lightColors.length],
        isBright: i % 12 === 0,
      }))

      // 2. Pre-render the ENTIRE photorealistic feathery Milky Way Galaxy ONCE onto a sprite!
      //    Each frame just rotates this single sprite -> ~20x FASTER!
      const spriteSize = Math.ceil(gRadius * 2.4)
      mwSprite = makeOffscreen(spriteSize, spriteSize)
      const mc = mwSprite.getContext('2d')
      const mid = spriteSize / 2

      mc.translate(mid, mid)

      // Wide outer halo feathering cleanly into glacial white sky
      const outerHalo = mc.createRadialGradient(0, 0, gRadius * 0.04, 0, 0, gRadius * 1.08)
      outerHalo.addColorStop(0, 'rgba(30, 58, 138, 0.58)')
      outerHalo.addColorStop(0.24, 'rgba(29, 78, 216, 0.38)')
      outerHalo.addColorStop(0.5, 'rgba(14, 165, 233, 0.2)')
      outerHalo.addColorStop(0.76, 'rgba(186, 230, 253, 0.08)')
      outerHalo.addColorStop(1, 'rgba(255, 255, 255, 0)')
      mc.fillStyle = outerHalo
      mc.beginPath()
      mc.arc(0, 0, gRadius * 1.08, 0, Math.PI * 2)
      mc.fill()

      const ARM_COUNT = 4
      const SPIRAL_TWIST = 3.45

      // 240 soft feathery nebula clouds along logarithmic spiral arms
      for (let i = 0; i < 240; i++) {
        const armIdx = i % ARM_COUNT
        const rNorm = 0.04 + Math.pow(rand(), 0.88) * 0.86
        const baseAngle = (armIdx / ARM_COUNT) * Math.PI * 2
        const isMajor = armIdx % 2 === 0
        const gauss = (rand() + rand() + rand()) / 3 - 0.5
        const angle = baseAngle + rNorm * SPIRAL_TWIST + gauss * (isMajor ? 0.36 : 0.52) * (0.4 + rNorm)
        const radius = (isMajor ? 0.13 : 0.1) * (0.65 + rand() * 0.85) * (0.45 + rNorm * 0.85) * gRadius
        const edgeFade = Math.max(0, 1 - Math.pow(rNorm, 1.65))
        const alpha = edgeFade * (isMajor ? 0.24 : 0.16) * (0.7 + rand() * 0.6)
        const bx = Math.cos(angle) * rNorm * gRadius
        const by = Math.sin(angle) * rNorm * gRadius

        const grad = mc.createRadialGradient(bx, by, 0, bx, by, radius)
        const kind = i % 3
        if (kind === 0) {
          grad.addColorStop(0, `rgba(30, 64, 175, ${alpha * 1.15})`)
          grad.addColorStop(0.45, `rgba(29, 78, 216, ${alpha * 0.55})`)
          grad.addColorStop(1, 'rgba(30, 58, 138, 0)')
        } else if (kind === 1) {
          grad.addColorStop(0, `rgba(56, 189, 248, ${alpha})`)
          grad.addColorStop(0.42, `rgba(14, 165, 233, ${alpha * 0.48})`)
          grad.addColorStop(1, 'rgba(14, 165, 233, 0)')
        } else {
          grad.addColorStop(0, `rgba(240, 249, 255, ${alpha * 1.05})`)
          grad.addColorStop(0.38, `rgba(186, 230, 253, ${alpha * 0.55})`)
          grad.addColorStop(1, 'rgba(186, 230, 253, 0)')
        }
        mc.fillStyle = grad
        mc.beginPath()
        mc.arc(bx, by, radius, 0, Math.PI * 2)
        mc.fill()
      }

      // 1,500 sparkling blue, cyan & white stars baked cleanly into the galaxy sprite
      for (let i = 0; i < 1500; i++) {
        const isField = i % 7 === 0
        const armIdx = i % ARM_COUNT
        const rNorm = isField ? Math.pow(rand(), 0.9) : Math.pow(rand(), 0.85)
        const baseAngle = (armIdx / ARM_COUNT) * Math.PI * 2
        const isMajor = armIdx % 2 === 0
        const gauss = (rand() + rand() + rand() + rand()) / 4 - 0.5
        const scatterAmp = isField ? Math.PI * 2 : (isMajor ? 0.42 : 0.62) * (0.28 + rNorm * 1.15)
        const angle = baseAngle + rNorm * SPIRAL_TWIST + gauss * scatterAmp * 2.1
        const r = rNorm * (0.94 + (rand() - 0.5) * 0.14) * gRadius

        const pick = rand()
        const color =
          rNorm < 0.24 || pick > 0.68
            ? '255,255,255'
            : pick > 0.36
              ? '186,230,253'
              : pick > 0.14
                ? '56,189,248'
                : '29,78,216'

        const isKnot = !isField && i % 38 === 0 && rNorm > 0.1 && rNorm < 0.78
        const size = isKnot ? 1.6 + rand() * 1.4 : 0.4 + Math.pow(rand(), 2.1) * (rNorm < 0.3 ? 1.8 : 1.45)
        const edgeFade = Math.max(0, 1 - Math.pow(rNorm, 1.85))
        const alpha = edgeFade * (isField ? 0.45 : 0.6 + rand() * 0.4)
        const sx = Math.cos(angle) * r
        const sy = Math.sin(angle) * r

        if (isKnot) {
          const kg = mc.createRadialGradient(sx, sy, 0, sx, sy, size * 5)
          kg.addColorStop(0, `rgba(255, 255, 255, ${alpha})`)
          kg.addColorStop(0.32, `rgba(125, 211, 252, ${alpha * 0.58})`)
          kg.addColorStop(1, 'rgba(14, 165, 233, 0)')
          mc.fillStyle = kg
          mc.beginPath()
          mc.arc(sx, sy, size * 5, 0, Math.PI * 2)
          mc.fill()
        }

        mc.fillStyle = `rgba(${color}, ${alpha})`
        mc.beginPath()
        mc.arc(sx, sy, size, 0, Math.PI * 2)
        mc.fill()
      }

      // Radiant white-blue galactic bulge core
      const coreGlow = mc.createRadialGradient(0, 0, 0, 0, 0, gRadius * 0.38)
      coreGlow.addColorStop(0, 'rgba(255, 255, 255, 1)')
      coreGlow.addColorStop(0.22, 'rgba(240, 249, 255, 0.96)')
      coreGlow.addColorStop(0.46, 'rgba(125, 211, 252, 0.72)')
      coreGlow.addColorStop(0.75, 'rgba(29, 78, 216, 0.25)')
      coreGlow.addColorStop(1, 'rgba(29, 78, 216, 0)')
      mc.fillStyle = coreGlow
      mc.beginPath()
      mc.arc(0, 0, gRadius * 0.38, 0, Math.PI * 2)
      mc.fill()
    }

    const resize = () => {
      // Cap DPR at 1.5 for blazing fast rendering while staying super crisp
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
      width = window.innerWidth
      height = window.innerHeight
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      canvas.style.width = `${width}px`
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      seed = 42
      if (isDark) buildDarkAssets()
      else buildLightAssets()
    }

    resize()
    window.addEventListener('resize', resize)

    const plasmaColor = (temp, alpha, doppler) => {
      const heat = Math.max(0, Math.min(1, temp + doppler * 0.26))
      const a = Math.max(0, Math.min(1, alpha * (1 + doppler * 0.32)))
      if (heat > 0.72) return `rgba(255, 250, 232, ${a})`
      if (heat > 0.45) {
        const k = (heat - 0.45) / 0.27
        return `rgba(255, ${Math.round(178 + k * 66)}, ${Math.round(68 + k * 145)}, ${a})`
      }
      const k = heat / 0.45
      return `rgba(${Math.round(150 + k * 105)}, ${Math.round(52 + k * 126)}, ${Math.round(16 + k * 52)}, ${a})`
    }

    const drawDiskHalf = (R, tiltRatio, timeSec, isFront) => {
      ctx.save()
      ctx.scale(1, tiltRatio)

      const sheetGrad = ctx.createRadialGradient(0, 0, R * 1.04, 0, 0, R * 3.85)
      sheetGrad.addColorStop(0, 'rgba(255, 250, 232, 0.9)')
      sheetGrad.addColorStop(0.11, 'rgba(253, 224, 130, 0.65)')
      sheetGrad.addColorStop(0.28, 'rgba(234, 138, 36, 0.38)')
      sheetGrad.addColorStop(0.55, 'rgba(168, 62, 18, 0.16)')
      sheetGrad.addColorStop(0.82, 'rgba(84, 24, 10, 0.05)')
      sheetGrad.addColorStop(1, 'rgba(0, 0, 0, 0)')

      ctx.beginPath()
      if (isFront) {
        ctx.arc(0, 0, R * 3.85, 0, Math.PI, false)
        ctx.arc(0, 0, R * 1.02, Math.PI, 0, true)
      } else {
        ctx.arc(0, 0, R * 3.85, Math.PI, Math.PI * 2, false)
        ctx.arc(0, 0, R * 1.02, Math.PI * 2, Math.PI, true)
      }
      ctx.closePath()
      ctx.fillStyle = sheetGrad
      ctx.fill()

      ctx.lineCap = 'round'
      for (let i = 0; i < diskParticles.length; i++) {
        const p = diskParticles[i]
        const theta = (p.angle + timeSec * p.speed) % (Math.PI * 2)
        if ((Math.sin(theta + p.arcSpan * 0.5) >= 0) !== isFront) continue

        const doppler = -Math.cos(theta)
        const r = R * (p.rNorm + p.yJitter)
        const temp = (1 - (p.rNorm - 1.16) / 2.65) * 0.78 + (1 - p.hueShift) * 0.28
        const baseAlpha = p.brightness * (isFront ? 0.72 : 0.5)
        ctx.strokeStyle = plasmaColor(temp, p.isHot ? baseAlpha * 1.3 : baseAlpha, doppler)
        ctx.lineWidth = (p.thickness * R) / 92
        ctx.beginPath()
        ctx.arc(0, 0, r, theta, theta + p.arcSpan, false)
        ctx.stroke()
      }

      ctx.restore()
    }

    const drawLensingArches = (R, timeSec) => {
      const upperHalo = ctx.createRadialGradient(0, -R * 0.14, R * 0.96, 0, -R * 0.14, R * 2.12)
      upperHalo.addColorStop(0, 'rgba(255, 250, 232, 0.85)')
      upperHalo.addColorStop(0.16, 'rgba(253, 210, 110, 0.52)')
      upperHalo.addColorStop(0.42, 'rgba(217, 108, 24, 0.22)')
      upperHalo.addColorStop(0.75, 'rgba(92, 30, 12, 0.06)')
      upperHalo.addColorStop(1, 'rgba(0, 0, 0, 0)')

      ctx.save()
      ctx.beginPath()
      ctx.ellipse(0, -R * 0.08, R * 1.48, R * 1.38, 0, Math.PI, Math.PI * 2, false)
      ctx.ellipse(0, 0, R * 0.99, R * 0.99, 0, Math.PI * 2, Math.PI, true)
      ctx.closePath()
      ctx.fillStyle = upperHalo
      ctx.fill()

      const lowerHalo = ctx.createRadialGradient(0, R * 0.14, R * 0.96, 0, R * 0.14, R * 1.72)
      lowerHalo.addColorStop(0, 'rgba(254, 232, 165, 0.58)')
      lowerHalo.addColorStop(0.26, 'rgba(220, 112, 28, 0.28)')
      lowerHalo.addColorStop(0.65, 'rgba(110, 36, 12, 0.08)')
      lowerHalo.addColorStop(1, 'rgba(0, 0, 0, 0)')

      ctx.beginPath()
      ctx.ellipse(0, R * 0.06, R * 1.32, R * 1.24, 0, 0, Math.PI, false)
      ctx.ellipse(0, 0, R * 0.99, R * 0.99, 0, Math.PI, 0, true)
      ctx.closePath()
      ctx.fillStyle = lowerHalo
      ctx.fill()

      ctx.lineCap = 'round'
      for (let i = 0; i < archRipples.length; i++) {
        const a = archRipples[i]
        const theta = a.angle + timeSec * a.speed
        const r = R * a.rOffset
        ctx.strokeStyle = plasmaColor(a.isUpper ? 0.85 : 0.68, a.alpha * (a.isUpper ? 0.7 : 0.46), -Math.cos(theta))
        ctx.lineWidth = (a.width * R) / 96
        ctx.beginPath()
        if (a.isUpper) {
          const start = Math.PI + ((theta % Math.PI) + Math.PI) % Math.PI
          ctx.ellipse(0, -R * 0.05, r * 1.06, r * 1.02, 0, start, Math.min(Math.PI * 2, start + a.span))
        } else {
          const start = ((theta % Math.PI) + Math.PI) % Math.PI
          ctx.ellipse(0, R * 0.05, r * 1.02, r * 0.96, 0, start, Math.min(Math.PI, start + a.span * 0.85))
        }
        ctx.stroke()
      }
      ctx.restore()
    }

    const renderFrame = (timeMs) => {
      const timeSec = timeMs * 0.001
      const isMobile = width < 640

      // 1-call cached sky backdrop
      if (staticBg) ctx.drawImage(staticBg, 0, 0)

      // Lightweight twinkling stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i]
        const alpha = s.alpha * (0.55 + 0.45 * Math.sin(timeSec * s.speed + s.phase))
        ctx.fillStyle = `rgba(${s.color}, ${alpha})`
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fill()

        if (s.isBright) {
          ctx.strokeStyle = `rgba(${s.color}, ${alpha * (isDark ? 0.6 : 0.42)})`
          ctx.lineWidth = 0.75
          const sp = s.r * 4.5
          ctx.beginPath()
          ctx.moveTo(s.x - sp, s.y)
          ctx.lineTo(s.x + sp, s.y)
          ctx.moveTo(s.x, s.y - sp)
          ctx.lineTo(s.x, s.y + sp)
          ctx.stroke()
        }
      }

      if (isDark) {
        const cx = width * 0.5
        const cy = height * 0.58
        const R = Math.min(width, height) * (isMobile ? 0.19 : 0.165)

        // Shooting stars
        meteorCooldown -= 1
        if (meteorCooldown <= 0) {
          const sx = Math.random() * width * 0.8
          const sy = Math.random() * height * 0.35
          const ang = (Math.PI / 180) * (24 + Math.random() * 16)
          const spd = 8 + Math.random() * 4
          meteors.push({ x: sx, y: sy, vx: Math.cos(ang) * spd, vy: Math.sin(ang) * spd, len: 90, life: 0, maxLife: 42 })
          meteorCooldown = 220 + Math.floor(Math.random() * 240)
        }
        for (let i = meteors.length - 1; i >= 0; i--) {
          const m = meteors[i]
          m.x += m.vx
          m.y += m.vy
          m.life += 1
          const fade = Math.sin((m.life / m.maxLife) * Math.PI)
          const mag = Math.hypot(m.vx, m.vy)
          ctx.strokeStyle = `rgba(255, 248, 220, ${fade * 0.78})`
          ctx.lineWidth = 1.4
          ctx.beginPath()
          ctx.moveTo(m.x, m.y)
          ctx.lineTo(m.x - (m.vx / mag) * m.len, m.y - (m.vy / mag) * m.len)
          ctx.stroke()
          if (m.life >= m.maxLife) meteors.splice(i, 1)
        }

        // Rotating Gargantua Black Hole
        ctx.save()
        ctx.translate(cx, cy)
        ctx.rotate(-0.22)

        ctx.save()
        ctx.globalCompositeOperation = 'screen'
        drawDiskHalf(R, 0.27, timeSec, false)
        drawLensingArches(R, timeSec)
        ctx.restore()

        // Event Horizon core
        ctx.fillStyle = '#000000'
        ctx.beginPath()
        ctx.arc(0, 0, R, 0, Math.PI * 2)
        ctx.fill()

        // Photon sphere ring
        const pg = ctx.createLinearGradient(-R, 0, R, 0)
        pg.addColorStop(0, 'rgba(255, 253, 242, 0.98)')
        pg.addColorStop(0.35, 'rgba(253, 224, 130, 0.85)')
        pg.addColorStop(0.75, 'rgba(234, 118, 28, 0.58)')
        pg.addColorStop(1, 'rgba(251, 191, 36, 0.72)')
        ctx.strokeStyle = pg
        ctx.lineWidth = Math.max(1.8, R * 0.032)
        ctx.beginPath()
        ctx.arc(0, 0, R * 1.015, 0, Math.PI * 2)
        ctx.stroke()

        // Front crossing disk
        ctx.save()
        ctx.globalCompositeOperation = 'screen'
        drawDiskHalf(R, 0.27, timeSec, true)
        const flareX = -R * 1.18
        const fg = ctx.createRadialGradient(flareX, 0, 0, flareX, 0, R * 0.76)
        fg.addColorStop(0, 'rgba(255, 253, 240, 0.72)')
        fg.addColorStop(0.32, 'rgba(253, 224, 130, 0.34)')
        fg.addColorStop(1, 'rgba(251, 191, 36, 0)')
        ctx.fillStyle = fg
        ctx.beginPath()
        ctx.arc(flareX, 0, R * 0.76, 0, Math.PI * 2)
        ctx.fill()
        ctx.restore()

        ctx.restore()
      } else if (mwSprite) {
        // BLAZING FAST 1-draw-call rotating Milky Way Galaxy!
        const gx = isMobile ? width * 0.78 : width * 0.83
        const gy = isMobile ? height * 0.18 : height * 0.24
        const gRadius = Math.max(width, height) * (isMobile ? 0.36 : 0.29)

        ctx.save()
        ctx.translate(gx, gy)
        ctx.rotate(-0.34)
        ctx.scale(1, 0.54)
        ctx.rotate(timeSec * 0.11)
        const half = mwSprite.width / 2
        ctx.drawImage(mwSprite, -half, -half)
        ctx.restore()

        // Crisp 4-point diffraction starlight flare at galactic core
        ctx.save()
        ctx.translate(gx, gy)
        const flareLen = gRadius * 0.34
        const fh = ctx.createLinearGradient(-flareLen, 0, flareLen, 0)
        fh.addColorStop(0, 'rgba(255,255,255,0)')
        fh.addColorStop(0.5, 'rgba(255,255,255,0.92)')
        fh.addColorStop(1, 'rgba(255,255,255,0)')
        ctx.strokeStyle = fh
        ctx.lineWidth = 2.2
        ctx.beginPath()
        ctx.moveTo(-flareLen, 0)
        ctx.lineTo(flareLen, 0)
        ctx.stroke()

        const fv = ctx.createLinearGradient(0, -flareLen * 0.7, 0, flareLen * 0.7)
        fv.addColorStop(0, 'rgba(255,255,255,0)')
        fv.addColorStop(0.5, 'rgba(224,242,254,0.88)')
        fv.addColorStop(1, 'rgba(255,255,255,0)')
        ctx.strokeStyle = fv
        ctx.lineWidth = 1.8
        ctx.beginPath()
        ctx.moveTo(0, -flareLen * 0.7)
        ctx.lineTo(0, flareLen * 0.7)
        ctx.stroke()
        ctx.restore()
      }

      animationId = requestAnimationFrame(renderFrame)
    }

    animationId = requestAnimationFrame(renderFrame)

    return () => {
      cancelAnimationFrame(animationId)
      window.removeEventListener('resize', resize)
    }
  }, [isDark])

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      aria-hidden="true"
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
    </div>
  )
}

export default SpaceBackground
