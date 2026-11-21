import React, { useState, useEffect, useRef } from 'react'
import confetti from 'canvas-confetti'
import { ScrapbookMonthTile } from './ScrapbookMonthTile'
import { ScrapbookPhotoFrame } from './ScrapbookPhotoFrame'
import {
  getAllMonthPhotos,
  saveMonthPhoto,
  deleteMonthPhoto
} from '../utils/photoStorage'
import {
  playStickerClick,
  playPageRustle,
  playSuccessChime,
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
  // Default to January selected so the scrapbook opens directly with a memory view
  const [selectedMonth, setSelectedMonth] = useState(MONTHS[0])
  const [photos, setPhotos] = useState({})
  const [toastMessage, setToastMessage] = useState('')
  const [catBubble, setCatBubble] = useState(null)
  const [zoomedPhoto, setZoomedPhoto] = useState(null)
  const toastTimeoutRef = useRef(null)
  const catTimeoutRef = useRef(null)

  // Load photos from IndexedDB on mount
  useEffect(() => {
    getAllMonthPhotos().then((saved) => {
      if (saved) setPhotos(saved)
    })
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

  // Handle month selection
  const handleSelectMonth = (month) => {
    if (selectedMonth?.id === month.id) return
    playStickerClick()
    setSelectedMonth(month)
  }

  // Handle saving new / replaced photo
  const handleUploadPhoto = async (monthId, dataUrl, fileName) => {
    const success = await saveMonthPhoto(monthId, dataUrl, fileName)
    if (success) {
      setPhotos((prev) => ({
        ...prev,
        [monthId]: { monthId, dataUrl, fileName, updatedAt: Date.now() }
      }))
      playSuccessChime()

      // Cute celebratory confetti
      confetti({
        particleCount: 45,
        spread: 60,
        origin: { x: 0.35, y: 0.5 },
        colors: ['#ffcad4', '#ff85a1', '#b5e2fa', '#ffd166', '#fff1e6']
      })

      showToast(`Added memory for ${selectedMonth?.name || 'this month'}! ♡`)
    }
  }

  // Handle deleting photo
  const handleDeletePhoto = async (monthId) => {
    await deleteMonthPhoto(monthId)
    setPhotos((prev) => {
      const copy = { ...prev }
      delete copy[monthId]
      return copy
    })
    showToast(`Photograph removed.`)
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

  // Easter egg: click Pusheen birthday cat
  const handleCatClick = () => {
    playCatMew()
    const phrases = [
      'Make a wish, Zia! 🎂✨',
      'The sweetest memories with you ♡',
      'Best birthday ever! 🐾',
      'Yummy birthday cake! 🍰'
    ]
    const chosen = phrases[Math.floor(Math.random() * phrases.length)]
    setCatBubble(chosen)
    if (catTimeoutRef.current) clearTimeout(catTimeoutRef.current)
    catTimeoutRef.current = setTimeout(() => setCatBubble(null), 3200)
  }

  const currentPhoto = selectedMonth ? photos[selectedMonth.id] : null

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
            photoData={currentPhoto}
            onUploadPhoto={handleUploadPhoto}
            onDeletePhoto={handleDeletePhoto}
            onEmptyClick={handleEmptyClick}
            onOpenZoom={() => setZoomedPhoto(currentPhoto)}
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

          {/* RIGHT PAGE: 12 Clickable Month Animal Cards Grid */}
          <div className="scrapbook-months-grid-layer" aria-label="12 Months of Memories">
            {MONTHS.map((month) => {
              const colPos = COL_POSITIONS[month.col]
              const rowPos = ROW_POSITIONS[month.row]
              return (
                <ScrapbookMonthTile
                  key={month.id}
                  month={month}
                  isSelected={selectedMonth?.id === month.id}
                  onSelect={handleSelectMonth}
                  hasPhoto={Boolean(photos[month.id]?.dataUrl)}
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

          {/* Subtle ambient floating sparkles */}
          <div className="scrapbook-ambient-sparkles" aria-hidden="true">
            <span className="scrapbook-sparkle sp-1">✦</span>
            <span className="scrapbook-sparkle sp-2">✧</span>
            <span className="scrapbook-sparkle sp-3">✦</span>
            <span className="scrapbook-sparkle sp-4">✧</span>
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
          onClick={() => setZoomedPhoto(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="scrapbook-lightbox-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="lightbox-image-wrap">
              <img
                src={zoomedPhoto.dataUrl}
                alt={selectedMonth?.name || 'Memory photo'}
                className="lightbox-full-img"
              />
            </div>
            <div className="lightbox-card-footer">
              <span className="lightbox-month-title">
                {selectedMonth?.name} {selectedMonth?.emoji} ({selectedMonth?.animal})
              </span>
              <button
                type="button"
                className="lightbox-close-button"
                onClick={() => setZoomedPhoto(null)}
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
