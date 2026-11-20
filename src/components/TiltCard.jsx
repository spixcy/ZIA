import React, { useRef, useState, useEffect } from 'react'

export function TiltCard({
  children,
  className = '',
  onClick,
  ariaLabel,
  disabled = false,
}) {
  const cardRef = useRef(null)
  const [reduceMotion, setReduceMotion] = useState(false)

  // Check user preference for reduced motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    setReduceMotion(mq.matches)
    const handler = (e) => setReduceMotion(e.matches)
    mq.addEventListener?.('change', handler)
    return () => mq.removeEventListener?.('change', handler)
  }, [])

  const [style, setStyle] = useState({
    transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
    boxShadow: '0 12px 32px rgba(28, 48, 16, 0.16), 0 3px 8px rgba(0, 0, 0, 0.04)',
    transition: 'transform 0.6s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.6s ease',
  })

  const handleMouseMove = (e) => {
    if (reduceMotion || disabled) return
    const card = cardRef.current
    if (!card) return

    const rect = card.getBoundingClientRect()
    // Normalise cursor position relative to card centre (-1 to +1)
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const centerX = rect.width / 2
    const centerY = rect.height / 2

    // Scrapbook card lift: gentle tilt (max ~5.5 degrees)
    const rotateX = ((y - centerY) / centerY) * -5.5
    const rotateY = ((x - centerX) / centerX) * 5.5

    // Dynamic natural shadow responding subtly to tilt direction
    const shadowX = (x - centerX) * -0.05
    const shadowY = Math.max(16, (y - centerY) * 0.1 + 18)

    setStyle({
      transform: `perspective(1100px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) scale3d(1.02, 1.02, 1.02) translateZ(10px)`,
      boxShadow: `${shadowX.toFixed(1)}px ${shadowY.toFixed(1)}px 36px rgba(20, 38, 12, 0.22), 0 3px 10px rgba(0, 0, 0, 0.06)`,
      transition: 'transform 0.12s ease-out, box-shadow 0.15s ease-out',
    })
  }

  const handleMouseLeave = () => {
    setStyle({
      transform: 'perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1) translateZ(0px)',
      boxShadow: '0 12px 32px rgba(28, 48, 16, 0.16), 0 3px 8px rgba(0, 0, 0, 0.04)',
      transition: 'transform 0.55s cubic-bezier(0.25, 1, 0.5, 1), box-shadow 0.55s ease',
    })
  }

  // Touch feedback for mobile / tablets
  const handleTouchStart = () => {
    if (reduceMotion || disabled) return
    setStyle({
      transform: 'perspective(1100px) scale3d(0.985, 0.985, 0.985)',
      boxShadow: '0 6px 16px rgba(28, 48, 16, 0.14)',
      transition: 'transform 0.15s ease',
    })
  }

  const handleTouchEnd = () => {
    handleMouseLeave()
  }

  return (
    <div
      ref={cardRef}
      className={`meadow-nav-card ${className}`}
      style={style}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onClick?.()
        }
      }}
      aria-label={ariaLabel}
    >
      {/* Soft inner paper texture / specular highlight sheen */}
      <div className="card-specular-glare" aria-hidden="true" />
      {children}
    </div>
  )
}
