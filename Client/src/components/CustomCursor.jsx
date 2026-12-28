import { useEffect, useRef } from 'react'
import './CustomCursor.css'

export default function CustomCursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const dot  = dotRef.current
    const ring = ringRef.current
    if (!dot || !ring) return

    // target (cursor position)
    let tx = -200, ty = -200
    // ring current (lerped)
    let rx = -200, ry = -200
    // ring scale (lerped)
    let rs = 1, targetScale = 1
    let raf

    const lerp = (a, b, t) => a + (b - a) * t

    /* ── Instant dot movement — zero lag ── */
    const onMove = (e) => {
      tx = e.clientX
      ty = e.clientY
      // Dot is truly instant — set directly, no rAF delay
      dot.style.transform = `translate(${tx}px,${ty}px) translate(-50%,-50%)`
    }

    /* ── Scale ring on hoverable elements ── */
    const onOver = (e) => {
      if (e.target.closest('a,button,.hoverable,[role="button"]')) {
        targetScale = 1.5
        ring.style.borderColor = 'rgba(157,101,255,0.75)'
        ring.style.background  = 'rgba(124,58,237,0.07)'
      }
    }
    const onOut = (e) => {
      if (e.target.closest('a,button,.hoverable,[role="button"]')) {
        targetScale = 1
        ring.style.borderColor = 'rgba(124,58,237,0.4)'
        ring.style.background  = 'transparent'
      }
    }

    /* ── Click feedback ── */
    const onDown = () => {
      targetScale = 0.75
      dot.style.background = 'var(--accent-blue)'
    }
    const onUp = () => {
      targetScale = 1
      dot.style.background = 'var(--accent-purple-light)'
    }

    /* ── Animation loop — fast lerp = no lag feeling ── */
    const animate = () => {
      // 0.22 = snappy but still smooth (was 0.11 — that was too slow)
      rx = lerp(rx, tx, 0.22)
      ry = lerp(ry, ty, 0.22)
      rs = lerp(rs, targetScale, 0.20)

      // Single transform call — scale handled here, not via CSS width/height
      ring.style.transform =
        `translate(${rx}px,${ry}px) translate(-50%,-50%) scale(${rs.toFixed(3)})`

      raf = requestAnimationFrame(animate)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    document.addEventListener('mouseover', onOver, { passive: true })
    document.addEventListener('mouseout',  onOut,  { passive: true })
    document.addEventListener('mousedown', onDown)
    document.addEventListener('mouseup',   onUp)
    raf = requestAnimationFrame(animate)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout',  onOut)
      document.removeEventListener('mousedown', onDown)
      document.removeEventListener('mouseup',   onUp)
    }
  }, [])

  return (
    <div aria-hidden="true">
      <div className="cursor-dot"  ref={dotRef}  />
      <div className="cursor-ring" ref={ringRef} />
    </div>
  )
}