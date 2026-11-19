import React, { useMemo } from 'react'

export function FloatingHearts() {
  // Generate random floaters with fixed seeds for smooth ambient motion
  const floaters = useMemo(() => {
    return Array.from({ length: 14 }, (_, i) => ({
      id: i,
      left: `${(i * 7 + 5) % 95}%`,
      delay: `${(i * 1.3) % 6}s`,
      duration: `${10 + ((i * 2.1) % 8)}s`,
      size: 14 + (i % 4) * 5,
      type: i % 3 === 0 ? 'sparkle' : 'heart',
      opacity: 0.35 + (i % 3) * 0.15,
    }))
  }, [])

  return (
    <div className="floating-elements-container" aria-hidden="true">
      {floaters.map(f => (
        <span
          key={f.id}
          className={`ambient-floater ${f.type}`}
          style={{
            left: f.left,
            animationDelay: f.delay,
            animationDuration: f.duration,
            fontSize: `${f.size}px`,
            opacity: f.opacity,
          }}
        >
          {f.type === 'heart' ? '♡' : '✦'}
        </span>
      ))}
    </div>
  )
}
