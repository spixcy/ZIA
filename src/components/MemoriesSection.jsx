import React, { useState, useEffect, useRef } from 'react'
import confetti from 'canvas-confetti'
import { ScrapbookMonthTile } from './ScrapbookMonthTile'
import { ScrapbookPhotoFrame } from './ScrapbookPhotoFrame'
import {
  ALBUM_YEARS,
  DEFAULT_ALBUM_YEAR,
  MEMORIES_BY_YEAR
} from '../data/memoriesLibrary'
import {
  playStickerClick,
  playPageRustle,
  playCatMew
} from '../utils/sound'

// 12 months data mapped to animal stickers
export const MONTHS = [
  { id: 'jan', name: 'January', shortName: 'Jan', animal: 'Cat', emoji: '🐱', col: 0, row: 0, tilt: -1.2 },
  { id: 'feb', name: 'February', shortName: 'Feb', animal: 'Rabbit', emoji: '🐰', col: 1, row: 0, tilt: 1.0 },
  { id: 'mar', name: 'March', shortName: 'Mar', animal: 'Bear', emoji: '🐻', col: 2, row: 0, tilt: -0.8 },
  { id: 'apr', name: 'April', shortName: 'Apr', animal: 'Chick', emoji: '🐥', col: 0, row: 1, tilt: 0.9 },
  { id: 'may', name: 'May', shortName: 'May', animal: 'Panda', emoji: '🐼', col: 1, row: 1, tilt: -1.0 },
  { id: 'jun', name: 'June', shortName: 'Jun', animal: 'Cat', emoji: '🐱', col: 2, row: 1, tilt: 0.7 },
  { id: 'jul', name: 'July', shortName: 'Jul', animal: 'Frog', emoji: '🐸', col: 0, row: 2, tilt: -0.9 },
  { id: 'aug', name: 'August', shortName: 'Aug', animal: 'Dog', emoji: '🐶', col: 1, row: 2, tilt: 1.1 },
  { id: 'sep', name: 'September', shortName: 'Sep', animal: 'Penguin', emoji: '🐧', col: 2, row: 2, tilt: -0.7 },
  { id: 'oct', name: 'October', shortName: 'Oct', animal: 'Pumpkin', emoji: '🎃', col: 0, row: 3, tilt: 0.8 },
  { id: 'nov', name: 'November', shortName: 'Nov', animal: 'Fox', emoji: '🦊', col: 1, row: 3, tilt: -1.1 },
  { id: 'dec', name: 'December', shortName: 'Dec', animal: 'Reindeer', emoji: '🦌', col: 2, row: 3, tilt: 0.6 },
]

// Precise percentages matching the 1280x720 scrapbook illustration
const COL_POSITIONS = [
  { left: '51.80%', width: '9.40%' },
  { left: '62.70%', width: '9.50%' },
  { left: '73.80%', width: '9.40%' }
]

const ROW_POSITIONS = [
  { top: '15.50%', height: '14.70%' },
  { top: '32.50%', height: '14.70%' },
  { top: '49.50%', height: '14.70%' },
  { top: '66.50%', height: '14.70%' }
]

export function MemoriesSection({ onBack }) {
  // Transition stages: 'video' | 'interactive'
  const [stage, setStage] = useState('video')
  const [videoFading, setVideoFading] = useState(false)
  const videoRef = useRef(null)

  // Interactive scrapbook state
  // Default to 2025 album and January selected so the scrapbook opens directly with a memory view
  const [activeYear, setActiveYear] = useState(DEFAULT_ALBUM_YEAR)
  const [selectedMonth, setSelectedMonth] = useState(MONTHS[0])
  const albums = MEMORIES_BY_YEAR
  const [activePhotoIndex, setActivePhotoIndex] = useState(0)
  const [pageTurn, setPageTurn] = useState(null) // 'next' | 'prev' | null
  const [pageSettling, setPageSettling] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  const [catBubble, setCatBubble] = useState(null)
  const [isZoomOpen, setIsZoomOpen] = useState(false)
  const toastTimeoutRef = useRef(null)
  const catTimeoutRef = useRef(null)
  const turnTimersRef = useRef([])

  // Clean up timers on unmount
  useEffect(() => {
    return () => {
      turnTimersRef.current.forEach((id) => clearTimeout(id))
      if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current)
      if (catTimeoutRef.current) clearTimeout(catTimeoutRef.current)
    }
  }, [])

  // Start video playback immediately on mount
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    video.currentTime = 0
    const playPromise = video.play()
    if (playPromise !== undefined) {
      playPromise.catch((err) => {
        console.warn('Scrapbook video autoplay prevented or failed:', err)
        // If autoplay fails, switch directly to interactive view so user is never blocked
        setStage('interactive')
      })
    }
  }, [])

  // Transition smoothly from video to interactive scrapbook
  const handleVideoEnd = () => {
    // Initiate gentle fade-out of video overlay to reveal interactive scrapbook
    setVideoFading(true)
    setTimeout(() => {
      setStage('interactive')
      setVideoFading(false)
      playPageRustle()
    }, 250)
  }

  const handleSkipVideo = () => {
    if (videoRef.current) {
      videoRef.current.pause()
    }
    setStage('interactive')
    playPageRustle()
  }

  // Turn scrapbook page between 2025 and 2026 with a 3D page-flip animation
  const handleTurnToYear = (targetYear) => {
    if (targetYear === activeYear || pageTurn) return
    const direction = targetYear > activeYear ? 'next' : 'prev'
    setIsZoomOpen(false)
    playPageRustle()
    setPageTurn(direction)

    turnTimersRef.current.forEach((id) => clearTimeout(id))
    const swapTimer = setTimeout(() => {
      setActiveYear(targetYear)
      setActivePhotoIndex(0)
      setPageSettling(true)
    }, 310)

    const endTimer = setTimeout(() => {
      setPageTurn(null)
      setPageSettling(false)
    }, 660)

    turnTimersRef.current = [swapTimer, endTimer]
  }

  // Handle month selection
  const handleSelectMonth = (month) => {
    if (selectedMonth?.id === month.id) return
    playStickerClick()
    setSelectedMonth(month)
    setActivePhotoIndex(0)
  }

  // Handle sliding to another photo in the active month
  const handleChangePhotoIndex = (nextIndex) => {
    playStickerClick()
    setActivePhotoIndex(nextIndex)
  }

  // Show friendly temporary notification
  const showToast = (msg) => {
    setToastMessage(msg)
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current)
    toastTimeoutRef.current = setTimeout(() => setToastMessage(''), 3000)
  }

  // Handle click on empty photo area
  const handleEmptyClick = () => {
    if (!selectedMonth) {
      showToast('Please pick a month from the right page first! 🐾')
    }
  }

  // Easter egg: click Pusheen birthday cat & cake
  const handleCatClick = () => {
    playCatMew()
    confetti({
      particleCount: 28,
      spread: 55,
      origin: { x: 0.24, y: 0.68 },
      colors: ['#ffcad4', '#ffd166', '#b5e2fa', '#fff1e6']
    })
    const phrases = [
      'Make a wish, Archita! 🎂✨',
      'The sweetest memories with you ♡',
      'Best birthday ever! 🐾',
      'Yummy birthday cake! 🍰'
    ]
    const chosen = phrases[Math.floor(Math.random() * phrases.length)]
    setCatBubble(chosen)
    if (catTimeoutRef.current) clearTimeout(catTimeoutRef.current)
    catTimeoutRef.current = setTimeout(() => setCatBubble(null), 3200)
  }

  const yearPhotos = albums[activeYear] || {}
  const currentPhotos = selectedMonth ? yearPhotos[selectedMonth.id] || [] : []
  const safePhotoIndex =
    currentPhotos.length > 0
      ? ((activePhotoIndex % currentPhotos.length) + currentPhotos.length) % currentPhotos.length
      : 0
  const zoomedPhoto = isZoomOpen && currentPhotos.length > 0 ? currentPhotos[safePhotoIndex] : null

  useEffect(() => {
    if (!isZoomOpen) return
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsZoomOpen(false)
      } else if (e.key === 'ArrowLeft' && currentPhotos.length > 1) {
        playStickerClick()
        setActivePhotoIndex((prev) => (prev - 1 + currentPhotos.length) % currentPhotos.length)
      } else if (e.key === 'ArrowRight' && currentPhotos.length > 1) {
        playStickerClick()
        setActivePhotoIndex((prev) => (prev + 1) % currentPhotos.length)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isZoomOpen, currentPhotos.length])

  return (
    <div
      className="scrapbook-viewport-container"
      role="dialog"
      aria-modal="true"
      aria-label="Birthday Memory Scrapbook"
    >
      {/* 1. Cinematic Animated Book Opening Video Layer */}
      {stage === 'video' && (
        <div
          className={`scrapbook-video-transition-layer ${
            videoFading ? 'is-fading-out' : ''
          }`}
        >
          <video
            ref={videoRef}
            src="/videos/scrapbook-open.mp4"
            className="scrapbook-transition-video"
            playsInline
            muted
            onEnded={handleVideoEnd}
            onError={() => {
              console.warn('Video failed to load, moving to scrapbook directly.')
              setStage('interactive')
            }}
          />

          {/* Discreet Skip button */}
          <button
            type="button"
            className="scrapbook-skip-intro-btn"
            onClick={handleSkipVideo}
            title="Skip animation to Memory Book"
          >
            <span>Skip ↷</span>
          </button>
        </div>
      )}

      {/* 2. Main Interactive Scrapbook Canvas Stage */}
      <div className="scrapbook-stage-wrapper">
        <div className="scrapbook-canvas">
          {/* Main Pristine Background Artwork */}
          <img
            src="/assets/scrapbook-bg.png"
            alt="Handmade Birthday Scrapbook Illustration"
            className="scrapbook-background-art"
            draggable="false"
          />

          {/* Elegant Vintage Bookmark Tab to return to Meadow */}
          <button
            type="button"
            className="scrapbook-bookmark-back-tab"
            onClick={onBack}
            aria-label="Return to Meadow Home"
            title="Return to Meadow"
          >
            <span className="bookmark-ribbon-tail" />
            <span className="bookmark-text">🌿 Meadow</span>
          </button>

          {/* LEFT PAGE: Interactive Photo Frame Overlay */}
          <ScrapbookPhotoFrame
            selectedMonth={selectedMonth}
            activeYear={activeYear}
            photos={currentPhotos}
            activeIndex={safePhotoIndex}
            onChangeIndex={handleChangePhotoIndex}
            onEmptyClick={handleEmptyClick}
            onOpenZoom={() => setIsZoomOpen(true)}
            isTurning={Boolean(pageTurn) || pageSettling}
          />

          {/* Adorable Pusheen Cat & Cake Easter Egg Overlay */}
          <div
            className="scrapbook-cat-cake-overlay"
            onClick={handleCatClick}
            title="Click for a birthday wish! 🐾"
            role="button"
            tabIndex={0}
            onKeyDown={(e) => e.key === 'Enter' && handleCatClick()}
            aria-label="Birthday Cat Mascot"
          >
            {catBubble && (
              <div className="cat-wish-bubble" role="status">
                <span>{catBubble}</span>
                <div className="cat-bubble-pointer" />
              </div>
            )}
          </div>

          {/* RIGHT PAGE HEADER: 2025 / 2026 Album Year Tabs */}
          <div className="scrapbook-year-switcher" role="tablist" aria-label="Album Year">
            {ALBUM_YEARS.map((year) => {
              const isActive = activeYear === year
              const yearTotalCount = Object.values(albums[year] || {}).reduce(
                (sum, arr) => sum + (arr?.length || 0),
                0
              )
              return (
                <button
                  key={year}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`scrapbook-year-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => handleTurnToYear(year)}
                  disabled={Boolean(pageTurn)}
                  title={`Open ${year} memories album`}
                >
                  <span className="year-tab-label">{year}</span>
                  {yearTotalCount > 0 && (
                    <span className="year-tab-count" aria-label={`${yearTotalCount} photos`}>
                      {yearTotalCount}
                    </span>
                  )}
                </button>
              )
            })}
          </div>

          {/* RIGHT PAGE: 12 Clickable Month Animal Cards Grid */}
          <div
            className={`scrapbook-months-grid-layer ${pageSettling ? 'is-page-settling' : ''}`}
            aria-label={`12 Months of ${activeYear} Memories`}
          >
            {MONTHS.map((month) => {
              const colPos = COL_POSITIONS[month.col]
              const rowPos = ROW_POSITIONS[month.row]
              const monthPhotoCount = yearPhotos[month.id]?.length || 0
              return (
                <ScrapbookMonthTile
                  key={`${activeYear}-${month.id}`}
                  month={month}
                  isSelected={selectedMonth?.id === month.id}
                  onSelect={handleSelectMonth}
                  hasPhoto={monthPhotoCount > 0}
                  photoCount={monthPhotoCount}
                  position={{
                    left: colPos.left,
                    top: rowPos.top,
                    width: colPos.width,
                    height: rowPos.height
                  }}
                />
              )
            })}
          </div>

          {/* Page-Turning Corner Button (Bottom-Right of Right Page) */}
          <button
            type="button"
            className={`scrapbook-page-turn-corner ${
              activeYear === 2025 ? 'turn-forward' : 'turn-backward'
            }`}
            onClick={() => handleTurnToYear(activeYear === 2025 ? 2026 : 2025)}
            disabled={Boolean(pageTurn)}
            aria-label={
              activeYear === 2025 ? 'Turn to 2026 album page' : 'Turn back to 2025 album page'
            }
            title={activeYear === 2025 ? 'Turn page to 2026 ↷' : 'Turn page back to 2025 ↶'}
          >
            <span className="page-curl-fold" aria-hidden="true" />
            <span className="page-turn-corner-text">
              {activeYear === 2025 ? '2026 ↷' : '↶ 2025'}
            </span>
          </button>

          {/* 3D Animated Turning Book Page Sheet */}
          {pageTurn && (
            <div className={`scrapbook-page-turn-stage direction-${pageTurn}`} aria-hidden="true">
              <div className="scrapbook-turning-sheet">
                <div className="turning-sheet-face turning-sheet-front">
                  <div className="turning-sheet-texture" />
                  <div className="turning-sheet-spine-shadow" />
                  <span className="turning-sheet-year-stamp">
                    {pageTurn === 'next' ? '2025' : '2026'}
                  </span>
                </div>
                <div className="turning-sheet-face turning-sheet-back">
                  <div className="turning-sheet-texture" />
                  <div className="turning-sheet-spine-shadow" />
                  <span className="turning-sheet-year-stamp">
                    {pageTurn === 'next' ? '2026' : '2025'}
                  </span>
                </div>
              </div>
              <div className="turning-sheet-cast-shadow" />
            </div>
          )}

          {/* Subtle ambient floating sparkles */}
          <div className="scrapbook-ambient-sparkles" aria-hidden="true">
            <span className="scrapbook-sparkle sp-1">✦</span>
            <span className="scrapbook-sparkle sp-2">✧</span>
            <span className="scrapbook-sparkle sp-3">✦</span>
            <span className="scrapbook-sparkle sp-4">✧</span>
          </div>

          {/* Corner Floating Balloons & Flying Props */}
          <div className="scrapbook-corner-props" aria-hidden="true">
            {/* Left-corner rising pastel balloons */}
            <div className="sb-corner-balloon sb-bal-1">
              <svg viewBox="0 0 60 110" className="sb-balloon-svg">
                <path d="M30 62 Q25 82 32 95 Q36 102 29 109" fill="none" stroke="#c89a7b" strokeWidth="1.8" strokeLinecap="round" />
                <ellipse cx="30" cy="31" rx="22" ry="27" fill="#f7a8b8" stroke="#8a5a44" strokeWidth="2" />
                <path d="M27 58 L33 58 L30 63 Z" fill="#f7a8b8" stroke="#8a5a44" strokeWidth="1.6" strokeLinejoin="round" />
                <ellipse cx="22" cy="21" rx="5" ry="9" transform="rotate(-22 22 21)" fill="rgba(255,255,255,0.55)" />
              </svg>
            </div>
            <div className="sb-corner-balloon sb-bal-2">
              <svg viewBox="0 0 60 110" className="sb-balloon-svg">
                <path d="M30 62 Q35 80 28 94 Q24 101 31 109" fill="none" stroke="#c89a7b" strokeWidth="1.8" strokeLinecap="round" />
                <ellipse cx="30" cy="31" rx="22" ry="27" fill="#a8dec9" stroke="#8a5a44" strokeWidth="2" />
                <path d="M27 58 L33 58 L30 63 Z" fill="#a8dec9" stroke="#8a5a44" strokeWidth="1.6" strokeLinejoin="round" />
                <ellipse cx="22" cy="21" rx="5" ry="9" transform="rotate(-22 22 21)" fill="rgba(255,255,255,0.55)" />
              </svg>
            </div>

            {/* Right-corner rising pastel balloons */}
            <div className="sb-corner-balloon sb-bal-3">
              <svg viewBox="0 0 60 110" className="sb-balloon-svg">
                <path d="M30 62 Q24 80 31 94 Q36 101 29 109" fill="none" stroke="#c89a7b" strokeWidth="1.8" strokeLinecap="round" />
                <ellipse cx="30" cy="31" rx="22" ry="27" fill="#ffe19c" stroke="#8a5a44" strokeWidth="2" />
                <path d="M27 58 L33 58 L30 63 Z" fill="#ffe19c" stroke="#8a5a44" strokeWidth="1.6" strokeLinejoin="round" />
                <ellipse cx="22" cy="21" rx="5" ry="9" transform="rotate(-22 22 21)" fill="rgba(255,255,255,0.6)" />
              </svg>
            </div>
            <div className="sb-corner-balloon sb-bal-4">
              <svg viewBox="0 0 60 110" className="sb-balloon-svg">
                <path d="M30 62 Q34 82 28 96 Q25 102 31 109" fill="none" stroke="#c89a7b" strokeWidth="1.8" strokeLinecap="round" />
                <ellipse cx="30" cy="31" rx="22" ry="27" fill="#b4d9fa" stroke="#8a5a44" strokeWidth="2" />
                <path d="M27 58 L33 58 L30 63 Z" fill="#b4d9fa" stroke="#8a5a44" strokeWidth="1.6" strokeLinejoin="round" />
                <ellipse cx="22" cy="21" rx="5" ry="9" transform="rotate(-22 22 21)" fill="rgba(255,255,255,0.55)" />
              </svg>
            </div>

            {/* Corner drifting tea & autumn leaves */}
            <div className="sb-corner-leaf sb-lf-1">
              <svg viewBox="0 0 40 40" className="md-leaf-svg">
                <path d="M8 32 C10 16, 20 8, 34 6 C32 20, 24 30, 8 32 Z" fill="#77b863" stroke="#3f6e31" strokeWidth="1.6" />
                <path d="M8 32 Q20 20 33 7" fill="none" stroke="#3f6e31" strokeWidth="1.4" strokeLinecap="round" />
              </svg>
            </div>
            <div className="sb-corner-leaf sb-lf-2">
              <svg viewBox="0 0 40 40" className="md-leaf-svg">
                <path d="M20 4 L23 13 L32 10 L26 19 L34 24 L24 26 L25 34 L20 29 L15 34 L16 26 L6 24 L14 19 L8 10 L17 13 Z" fill="#e88d4f" stroke="#8a4419" strokeWidth="1.5" strokeLinejoin="round" />
              </svg>
            </div>

            {/* Corner floating stars & hearts */}
            <span className="sb-corner-prop sb-prop-1">♡</span>
            <span className="sb-corner-prop sb-prop-2">✿</span>
            <span className="sb-corner-prop sb-prop-3">★</span>
            <span className="sb-corner-prop sb-prop-4">♡</span>
          </div>

          {/* Friendly temporary toast notification */}
          {toastMessage && (
            <div className="scrapbook-toast" role="status">
              <span>{toastMessage}</span>
            </div>
          )}
        </div>
      </div>

      {/* Lightbox Photo Preview Modal */}
      {zoomedPhoto && (
        <div
          className="scrapbook-lightbox-backdrop"
          onClick={() => setIsZoomOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="scrapbook-lightbox-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lightbox-image-wrap">
              {zoomedPhoto.type === 'video' ? (
                <video
                  key={zoomedPhoto.id}
                  src={zoomedPhoto.src}
                  controls
                  autoPlay
                  playsInline
                  className="lightbox-full-img"
                />
              ) : (
                <img
                  src={zoomedPhoto.src}
                  alt={selectedMonth?.name || 'Memory photo'}
                  className="lightbox-full-img"
                />
              )}
              {currentPhotos.length > 1 && (
                <>
                  <button
                    type="button"
                    className="lightbox-slide-arrow arrow-prev"
                    onClick={() =>
                      handleChangePhotoIndex(
                        (safePhotoIndex - 1 + currentPhotos.length) % currentPhotos.length
                      )
                    }
                    aria-label="Previous photo"
                    title="Previous photo"
                  >
                    <span aria-hidden="true">‹</span>
                  </button>
                  <button
                    type="button"
                    className="lightbox-slide-arrow arrow-next"
                    onClick={() =>
                      handleChangePhotoIndex((safePhotoIndex + 1) % currentPhotos.length)
                    }
                    aria-label="Next photo"
                    title="Next photo"
                  >
                    <span aria-hidden="true">›</span>
                  </button>
                </>
              )}
            </div>
            <div className="lightbox-card-footer">
              <span className="lightbox-month-title">
                {selectedMonth?.name} {activeYear} {selectedMonth?.emoji} ({selectedMonth?.animal})
                {currentPhotos.length > 1 && (
                  <span className="lightbox-counter">
                    {' '}
                    · {safePhotoIndex + 1} / {currentPhotos.length}
                  </span>
                )}
              </span>
              <button
                type="button"
                className="lightbox-close-button"
                onClick={() => setIsZoomOpen(false)}
              >
                Close ♡
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
