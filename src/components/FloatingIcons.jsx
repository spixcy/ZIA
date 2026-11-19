import React, { useMemo } from 'react'

// Each stream item: what it looks like, how it moves
const ICON_POOL = [
  { el: '♡',  cls: 'fi-heart',      size: 22 },
  { el: '♡',  cls: 'fi-heart',      size: 16 },
  { el: '♡',  cls: 'fi-heart',      size: 28 },
  { el: '✦',  cls: 'fi-sparkle',    size: 14 },
  { el: '✦',  cls: 'fi-sparkle',    size: 20 },
  { el: '✧',  cls: 'fi-sparkle',    size: 12 },
  { el: '♪',  cls: 'fi-note',       size: 20 },
  { el: '♫',  cls: 'fi-note',       size: 18 },
  { el: '✿',  cls: 'fi-flower',     size: 18 },
  { el: '❋',  cls: 'fi-flower',     size: 16 },
  { el: '◇',  cls: 'fi-diamond',    size: 14 },
  { el: '⭐', cls: 'fi-star',       size: 16 },
]

function seeded(i, scale) {
  // Simple deterministic pseudo-random from index
  return ((i * 7919 + 13) % 100) / 100 * scale
}

export function FloatingIcons() {
  const items = useMemo(() => {
    return Array.from({ length: 22 }, (_, i) => {
      const pool = ICON_POOL[i % ICON_POOL.length]
      return {
        id: i,
        ...pool,
        // Spread evenly across full width with some jitter
        left: `${(i * (95 / 22) + seeded(i, 4)) % 96}%`,
        // Stagger start so they don't all pop at once
        delay: `-${seeded(i * 3, 14).toFixed(1)}s`,
        // Each item has a slightly different total cycle duration
        duration: `${(12 + seeded(i * 5, 8)).toFixed(1)}s`,
        // Slight horizontal drift direction: left or right
        drift: i % 2 === 0 ? 'drift-left' : 'drift-right',
        opacity: 0.4 + seeded(i * 2, 0.45),
      }
    })
  }, [])

  return (
    <div className="floating-icons-container" aria-hidden="true">
      {items.map(item => (
        <span
          key={item.id}
          className={`fi-item ${item.cls} ${item.drift}`}
          style={{
            left: item.left,
            fontSize: `${item.size}px`,
            animationDelay: item.delay,
            animationDuration: item.duration,
            opacity: item.opacity,
          }}
        >
          {item.el}
        </span>
      ))}
    </div>
  )
}
