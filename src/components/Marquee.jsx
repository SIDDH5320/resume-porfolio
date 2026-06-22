// Seamless infinite marquee (Billie's signature scrolling text bands).
// Two identical groups; each carries the gap as trailing padding so the
// track translating -50% loops perfectly with no jump.
export default function Marquee({
  children,
  duration = 30,
  reverse = false,
  gap = '0px',
  className = '',
}) {
  const anim = reverse ? 'animate-marquee-reverse' : 'animate-marquee'
  const groupStyle = { gap, paddingRight: gap }
  return (
    <div className={`marquee ${className}`}>
      <div className={`marquee__track ${anim}`} style={{ '--marquee-duration': `${duration}s` }}>
        <div className="flex items-center shrink-0" style={groupStyle}>
          {children}
        </div>
        <div className="flex items-center shrink-0" style={groupStyle} aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  )
}
