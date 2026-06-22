import { useEffect, useRef, useState } from 'react'

// A blob cursor that trails the mouse and grows over interactive elements.
// Disabled automatically on touch / coarse-pointer devices.
export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const fine = window.matchMedia('(pointer: fine)').matches
    if (!fine) return
    setEnabled(true)

    const dot = dotRef.current
    const ring = ringRef.current

    // mouse position (target) and ring position (eased)
    let mx = window.innerWidth / 2
    let my = window.innerHeight / 2
    let rx = mx
    let ry = my
    let rafId

    function onMove(e) {
      mx = e.clientX
      my = e.clientY
      dot.style.transform = `translate3d(${mx}px, ${my}px, 0)`
    }

    function isHoverable(el) {
      return !!el?.closest?.('a, button, [data-cursor-hover]')
    }
    function onOver(e) {
      if (isHoverable(e.target)) ring.classList.add('cursor-grow')
    }
    function onOut(e) {
      if (isHoverable(e.target)) ring.classList.remove('cursor-grow')
    }

    function loop() {
      rx += (mx - rx) * 0.18
      ry += (my - ry) * 0.18
      ring.style.transform = `translate3d(${rx}px, ${ry}px, 0)`
      rafId = requestAnimationFrame(loop)
    }
    rafId = requestAnimationFrame(loop)

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseover', onOver)
    document.addEventListener('mouseout', onOut)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.removeEventListener('mouseout', onOut)
    }
  }, [])

  if (!enabled) return null

  return (
    <>
      <style>{`
        .cursor-dot, .cursor-ring {
          position: fixed; top: 0; left: 0; pointer-events: none; z-index: 9999;
          border-radius: 9999px; will-change: transform; margin-left: -4px; margin-top: -4px;
        }
        .cursor-dot { width: 8px; height: 8px; background: #c8ff00; }
        .cursor-ring {
          width: 36px; height: 36px; margin-left: -18px; margin-top: -18px;
          border: 1px solid rgba(245,245,240,0.6);
          transition: width .25s ease, height .25s ease, margin .25s ease,
                      background-color .25s ease, border-color .25s ease;
        }
        .cursor-ring.cursor-grow {
          width: 64px; height: 64px; margin-left: -32px; margin-top: -32px;
          background: rgba(200,255,0,0.12); border-color: rgba(200,255,0,0.6);
        }
      `}</style>
      <div ref={ringRef} className="cursor-ring" />
      <div ref={dotRef} className="cursor-dot" />
    </>
  )
}
