import React, { useEffect, useState } from 'react'

/**
 * Interactive Photo Frame positioned over the large photo frame on the left page.
 * Displays hardcoded memories for the selected month and year with looping
 * left/right slide navigation and full-size view mode.
 */
export function ScrapbookPhotoFrame({
  selectedMonth,
  activeYear = 2025,
  photos = [],
  activeIndex = 0,
  onChangeIndex,
  onEmptyClick,
  onOpenZoom,
  isTurning = false
}) {
  const [isHovered, setIsHovered] = useState(false)
  const [isSlideshow, setIsSlideshow] = useState(false)
  const [slideDir, setSlideDir] = useState(null) // 'next' | 'prev' | null

  useEffect(() => {
    setSlideDir(null)
    setIsSlideshow(false)
  }, [selectedMonth?.id, activeYear])

  const totalPhotos = photos.length
  const safeIndex = totalPhotos > 0 ? ((activeIndex % totalPhotos) + totalPhotos) % totalPhotos : 0
  const currentPhoto = totalPhotos > 0 ? photos[safeIndex] : null

  useEffect(() => {
    if (!isSlideshow || totalPhotos <= 1) return
    const timer = setInterval(() => {
      setSlideDir('next')
      onChangeIndex?.((safeIndex + 1) % totalPhotos)
    }, 3400)
    return () => clearInterval(timer)
  }, [isSlideshow, safeIndex, totalPhotos, onChangeIndex])

  const handlePrev = (e) => {
    e.stopPropagation()
    if (totalPhotos <= 1) return
    setSlideDir('prev')
    onChangeIndex?.((safeIndex - 1 + totalPhotos) % totalPhotos)
  }

  const handleNext = (e) => {
    e.stopPropagation()
    if (totalPhotos <= 1) return
    setSlideDir('next')
    onChangeIndex?.((safeIndex + 1) % totalPhotos)
  }

  const handleFrameClick = () => {
    if (!selectedMonth) {
      onEmptyClick?.()
    } else if (currentPhoto) {
      onOpenZoom?.()
    }
  }

  const slideAnimClass =
    slideDir === 'next'
      ? 'slide-from-right'
      : slideDir === 'prev'
      ? 'slide-from-left'
      : ''

  const mediaSrc = currentPhoto?.src || currentPhoto?.dataUrl

  return (
    <div
      className={`scrapbook-photo-frame-area ${currentPhoto ? 'has-image' : 'is-empty'} ${
        isTurning ? 'is-page-turning' : ''
      }`}
      onClick={handleFrameClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      role="region"
      aria-label="Memory Photograph Frame"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          handleFrameClick()
        } else if (e.key === 'ArrowLeft' && totalPhotos > 1) {
          e.preventDefault()
          handlePrev(e)
        } else if (e.key === 'ArrowRight' && totalPhotos > 1) {
          e.preventDefault()
          handleNext(e)
        }
      }}
    >
      {mediaSrc ? (
        <div className="photo-display-container">
          {currentPhoto.type === 'video' ? (
            <video
              key={`${activeYear}-${selectedMonth?.id}-${currentPhoto.id}`}
              src={mediaSrc}
              className={`photo-display-img is-video ${slideAnimClass}`}
              controls
              playsInline
              preload="metadata"
              onClick={(e) => e.stopPropagation()}
            />
          ) : (
            <img
              key={`${activeYear}-${selectedMonth?.id}-${currentPhoto.id}`}
              src={mediaSrc}
              alt={`Memory ${safeIndex + 1} for ${selectedMonth?.name || 'Selected Month'} ${activeYear}`}
              className={`photo-display-img ${slideAnimClass}`}
              draggable="false"
            />
          )}

          {/* Subtle paper vignette overlay */}
          <div className="photo-vignette-overlay" aria-hidden="true" />

          {/* Looping Left / Right Slide Arrows when multiple memories exist */}
          {totalPhotos > 1 && (
            <>
              <button
                type="button"
                className="photo-slide-arrow arrow-prev"
                onClick={handlePrev}
                aria-label="Previous memory"
                title="Previous memory"
              >
                <span aria-hidden="true">‹</span>
              </button>

              <button
                type="button"
                className="photo-slide-arrow arrow-next"
                onClick={handleNext}
                aria-label="Next memory"
                title="Next memory"
              >
                <span aria-hidden="true">›</span>
              </button>

              <div className="photo-counter-pill" aria-label={`Memory ${safeIndex + 1} of ${totalPhotos}`}>
                {safeIndex + 1} / {totalPhotos}
              </div>
            </>
          )}

          {/* Month tag sticker on the photo */}
          <div className="photo-month-caption-tag" aria-hidden="true">
            <span className="month-tag-text">
              {selectedMonth?.name} {activeYear}
            </span>
            <span className="month-tag-icon">{selectedMonth?.emoji}</span>
          </div>

          {/* View & Slideshow buttons revealed on hover */}
          <div
            className={`photo-hover-actions ${isHovered || isSlideshow ? 'visible' : ''}`}
            onClick={(e) => e.stopPropagation()}
          >
            {totalPhotos > 1 && (
              <button
                type="button"
                className={`photo-action-btn btn-slideshow ${isSlideshow ? 'is-playing' : ''}`}
                onClick={() => setIsSlideshow((prev) => !prev)}
                title={isSlideshow ? 'Pause slideshow' : 'Auto-play slideshow'}
              >
                <span>{isSlideshow ? '⏸ Pause' : '▶ Slideshow'}</span>
              </button>
            )}
            <button
              type="button"
              className="photo-action-btn btn-zoom"
              onClick={onOpenZoom}
              title="View full size"
            >
              <span>🔍 View</span>
            </button>
          </div>
        </div>
      ) : (
        /* Empty read-only frame state */
        <div className="photo-empty-prompt">
          {selectedMonth ? (
            <div className="empty-month-active-hint">
              <span className="prompt-sparkle">{selectedMonth.emoji}</span>
              <span className="prompt-text">
                No memories for {selectedMonth.name} {activeYear} yet
              </span>
            </div>
          ) : (
            <div className="empty-unselected-hint">
              <span className="prompt-subtext">Click a month to view memories</span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
