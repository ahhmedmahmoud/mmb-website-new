import { motion } from 'framer-motion'

export const ease = [0.22, 1, 0.36, 1]
const reveal = {
  hidden: { opacity: 0, y: 28 },
  show: (i = 0) => ({ opacity: 1, y: 0, transition: { duration: 0.8, ease, delay: i * 0.08 } }),
}
export const Reveal = ({ as = 'div', i = 0, children, ...p }) => {
  const M = motion[as]
  return (
    <M variants={reveal} initial="hidden" whileInView="show" viewport={{ once: true, margin: '-8% 0px' }} custom={i} {...p}>
      {children}
    </M>
  )
}

export const Chevrons = ({ className = '' }) => (
  <svg className={`chev ${className}`} viewBox="0 0 120 40" aria-hidden="true">
    <path d="M0 0h16l20 20-20 20H0l20-20z" fill="var(--y)" />
    <path d="M40 0h16l20 20-20 20H40l20-20z" fill="currentColor" />
    <path d="M80 0h16l20 20-20 20H80l20-20z" fill="currentColor" />
  </svg>
)

export const Eyebrow = ({ children }) => (
  <p className="eyebrow"><Chevrons />{children}</p>
)

export const Arrow = () => (
  <svg className="arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="2" /></svg>
)

/**
 * ChevronWatermark — massive brand chevron pattern used as hero/section watermark.
 * Mirrors the stationery: first chevron yellow, next 4 alternating white/outline.
 * Scales to its container via viewBox.
 */
export const ChevronWatermark = ({ className = '', count = 5 }) => {
  // Chevron width = 80, gap = 20, arrow depth = 40; one unit = 100 wide
  const unit = 100
  const h = 240
  return (
    <svg className={`chev-mark ${className}`} viewBox={`0 0 ${unit * count + 40} ${h}`} aria-hidden="true" preserveAspectRatio="xMidYMid slice">
      {Array.from({ length: count }).map((_, i) => {
        const x = i * unit
        const fill = i === 0 ? 'var(--y)' : i % 2 ? 'var(--text)' : 'var(--text)'
        const opacity = i === 0 ? 1 : i === 1 ? 0.95 : i === 2 ? 0.55 : i === 3 ? 0.25 : 0.12
        return (
          <path
            key={i}
            d={`M${x} 0h80l40 ${h / 2}-40 ${h / 2}h-80l40 -${h / 2}z`}
            fill={fill}
            opacity={opacity}
          />
        )
      })}
    </svg>
  )
}
