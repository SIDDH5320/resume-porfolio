import { useEffect, useRef } from 'react'

/**
 * PremiumCursor — magnetic dual-ring cursor for the resume portfolio.
 * Reads refs live on every frame → safe with React 18 StrictMode.
 */
export default function CustomCursor() {
  const dotRef  = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    // Only enable on fine-pointer (mouse) devices
    if (!window.matchMedia('(pointer: fine)').matches) return

    const lerp = (a, b, t) => a + (b - a) * t

    const pos     = { x: window.innerWidth / 2,  y: window.innerHeight / 2 }
    const ringPos = { x: pos.x, y: pos.y }
    let rafId     = null

    const POINTER_SEL = 'a, button, [role="button"], input[type="submit"], [data-cursor-hover], label[for], select'
    const TEXT_SEL    = 'input[type="text"], input[type="email"], textarea, [data-cursor-text]'

    // Read refs live every frame — never stale after StrictMode remount
    function loop() {
      const dot    = dotRef.current
      const ringEl = ringRef.current

      if (dot && ringEl) {
        ringPos.x = lerp(ringPos.x, pos.x, 0.14)
        ringPos.y = lerp(ringPos.y, pos.y, 0.14)
        dot.style.transform    = `translate3d(${pos.x}px,${pos.y}px,0) translate(-50%,-50%)`
        ringEl.style.transform = `translate3d(${ringPos.x}px,${ringPos.y}px,0) translate(-50%,-50%)`
      }

      rafId = requestAnimationFrame(loop)
    }

    function onMove(e) {
      pos.x = e.clientX
      pos.y = e.clientY

      const dot    = dotRef.current
      const ringEl = ringRef.current
      if (!dot || !ringEl) return

      const isPointer = !!e.target.closest(POINTER_SEL)
      const isText    = !!e.target.closest(TEXT_SEL)

      if (isText) {
        ringEl.classList.remove('cursor-grow')
        ringEl.classList.add('cursor-text')
        dot.style.opacity = '0'
      } else if (isPointer) {
        ringEl.classList.add('cursor-grow')
        ringEl.classList.remove('cursor-text')
        dot.style.opacity = '0'
      } else {
        ringEl.classList.remove('cursor-grow', 'cursor-text')
        dot.style.opacity = '1'
      }
    }

    function onLeave() {
      const dot    = dotRef.current
      const ringEl = ringRef.current
      if (dot)    dot.style.opacity    = '0'
      if (ringEl) ringEl.style.opacity = '0'
    }

    function onEnter() {
      const dot    = dotRef.current
      const ringEl = ringRef.current
      if (dot)    dot.style.opacity    = ''
      if (ringEl) ringEl.style.opacity = ''
    }

    window.addEventListener('mousemove', onMove)
    document.addEventListener('mouseleave', onLeave)
    document.addEventListener('mouseenter', onEnter)
    rafId = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseleave', onLeave)
      document.removeEventListener('mouseenter', onEnter)
    }
  }, [])

  return (
    <>
      <style>{`
        *, *::before, *::after { cursor: none !important; }

        :root {
          --cursor-accent: #0099ff;
          --cursor-accent-glow: rgba(0, 153, 255, 0.4);
          --cursor-accent-bg: rgba(0, 153, 255, 0.1);
        }

        .cursor-dot, .cursor-ring {
          position: fixed;
          top: 0; left: 0;
          pointer-events: none;
          z-index: 99999;
          border-radius: 50%;
          will-change: transform;
          transition: opacity 0.25s ease;
        }

        /* Inner dot — snaps to pointer */
        .cursor-dot {
          width: 8px;
          height: 8px;
          background: var(--cursor-accent);
          box-shadow: 0 0 8px var(--cursor-accent), 0 0 18px var(--cursor-accent-glow);
          transition: opacity 0.2s ease;
        }

        /* Outer ring — lerp-follows */
        .cursor-ring {
          width: 36px;
          height: 36px;
          border: 2px solid var(--cursor-accent);
          background: transparent;
          box-shadow: 0 0 10px var(--cursor-accent-glow);
          transition:
            width  0.25s cubic-bezier(0.34, 1.56, 0.64, 1),
            height 0.25s cubic-bezier(0.34, 1.56, 0.64, 1),
            background 0.25s ease,
            border-color 0.25s ease,
            box-shadow 0.25s ease,
            border-radius 0.25s ease,
            opacity 0.25s ease;
        }

        /* Hover: expand + glow fill */
        .cursor-ring.cursor-grow {
          width: 56px;
          height: 56px;
          background: var(--cursor-accent-bg);
          border-color: var(--cursor-accent);
          box-shadow:
            0 0 18px var(--cursor-accent-glow),
            0 0 40px var(--cursor-accent-bg),
            inset 0 0 12px var(--cursor-accent-bg);
        }

        /* Text inputs: morph into blinking bar */
        .cursor-ring.cursor-text {
          width: 3px;
          height: 28px;
          border-radius: 2px;
          background: var(--cursor-accent);
          border: none;
          box-shadow: 0 0 10px var(--cursor-accent-glow);
        }

        @media (hover: none) and (pointer: coarse) {
          *, *::before, *::after { cursor: auto !important; }
          .cursor-dot, .cursor-ring { display: none; }
        }
      `}</style>

      <div ref={ringRef} className="cursor-ring" aria-hidden="true" />
      <div ref={dotRef}  className="cursor-dot"  aria-hidden="true" />
    </>
  )
}

