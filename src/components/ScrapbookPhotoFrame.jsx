import React, { useEffect, useRef, useState } from 'react'

function readImageFiles(fileList) {
  const imageFiles = Array.from(fileList || []).filter((f) => f.type.startsWith('image/'))
  if (imageFiles.length === 0) return Promise.resolve([])

  return Promise.all(
    imageFiles.map(
      (file) =>
        new Promise((resolve) => {
          const reader = new FileReader()
          reader.onload = (event) => {
            const dataUrl = event.target?.result
            resolve(dataUrl ? { dataUrl, fileName: file.name } : null)
          }
          reader.onerror = () => resolve(null)
          reader.readAsDataURL(file)
        })
    )
  ).then((results) => results.filter(Boolean))
}

/**
 * Interactive Photo Frame positioned over the large photo frame on the left page.
 * Supports multiple photos per month with looping left/right slide navigation.
 */
export function ScrapbookPhotoFrame({
  selectedMonth,
  activeYear = 2025,
  photos = [],
  activeIndex = 0,
  onChangeIndex,
  onUploadPhotos,
  onDeletePhoto,
  onEmptyClick,
  onOpenZoom,
  isTurning = false
}) {
  const fileInputRef = useRef(null)
  const [isHovered, setIsHovered] = useState(false)
  const [isDragOver, setIsDragOver] = useState(false)
  const [slideDir, setSlideDir] = useState(null) // 'next' | 'prev' | null

  useEffect(() => {
    setSlideDir(null)
  }, [selectedMonth?.id, activeYear])

  const totalPhotos = photos.length
  const safeIndex = totalPhotos > 0 ? ((activeIndex % totalPhotos) + totalPhotos) % totalPhotos : 0
  const currentPhoto = totalPhotos > 0 ? photos[safeIndex] : null

  // Trigger file selection dialog
  const handleTriggerUpload = () => {
    if (!selectedMonth) {
      onEmptyClick?.()
      return
    }
    fileInputRef.current?.click()
  }

  // Handle selected image file(s)
  const handleFileChange = async (e) => {
    const files = e.target.files
    if (!files || files.length === 0) return

    const hasImage = Array.from(files).some((f) => f.type.startsWith('image/'))
    if (!hasImage) {
      alert('Please choose an image file (JPEG, PNG, WEBP, etc.) ♡')
      e.target.value = ''
      return
    }

    const items = await readImageFiles(files)
    if (items.length > 0 && selectedMonth) {
      setSlideDir('next')
      onUploadPhotos(selectedMonth.id, items)
    }

    // Reset input value so re-uploading the same file still triggers onChange
    e.target.value = ''
  }

  // Handle drag and drop upload (supports multiple files)
  const handleDrop = async (e) => {
    e.preventDefault()
    setIsDragOver(false)
    if (!selectedMonth) {
      onEmptyClick?.()
      return
    }

    const items = await readImageFiles(e.dataTransfer.files)
    if (items.length > 0 && selectedMonth) {
      setSlideDir('next')
      onUploadPhotos(selectedMonth.id, items)
    }
  }

  const handleDragOver = (e) => {
    e.preventDefault()
    if (selectedMonth) setIsDragOver(true)
  }

  const handleDragLeave = () => {
    setIsDragOver(false)
  }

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

  const handleDelete = (e) => {
    e.stopPropagation()
    if (!selectedMonth || !currentPhoto) return
    const label =
      totalPhotos > 1
        ? `Remove this photograph (${safeIndex + 1} of ${totalPhotos}) from ${selectedMonth.name}?`
        : `Remove photograph for ${selectedMonth.name}?`
    if (window.confirm(label)) {
      onDeletePhoto(selectedMonth.id, currentPhoto.id)
    }
  }

  const handleFrameClick = () => {
    if (!selectedMonth) {
      onEmptyClick?.()
    } else if (currentPhoto) {
      onOpenZoom?.()
    } else {
      handleTriggerUpload()
    }
  }

  const slideAnimClass =
    slideDir === 'next'
      ? 'slide-from-right'
      : slideDir === 'prev'
      ? 'slide-from-left'
      : ''

  return (
    <div
      className={`scrapbook-photo-frame-area ${currentPhoto ? 'has-image' : 'is-empty'} ${
        isDragOver ? 'is-drag-over' : ''
      } ${isTurning ? 'is-page-turning' : ''}`}
      onClick={handleFrameClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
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
      {/* Hidden file input (supports multiple photos at once) */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        multiple
        style={{ display: 'none' }}
        aria-hidden="true"
      />

      {/* Render uploaded photograph */}
      {currentPhoto?.dataUrl ? (
        <div className="photo-display-container">
          <img
            key={`${activeYear}-${selectedMonth?.id}-${currentPhoto.id}`}
            src={currentPhoto.dataUrl}
            alt={`Memory ${safeIndex + 1} for ${selectedMonth?.name || 'Selected Month'} ${activeYear}`}
            className={`photo-display-img ${slideAnimClass}`}
            draggable="false"
          />

          {/* Subtle paper vignette overlay */}
          <div className="photo-vignette-overlay" aria-hidden="true" />

          {/* Looping Left / Right Slide Arrows when multiple photos exist */}
          {totalPhotos > 1 && (
            <>
              <button
                type="button"
                className="photo-slide-arrow arrow-prev"
                onClick={handlePrev}
                aria-label="Previous photo"
                title="Previous photo"
              >
                <span aria-hidden="true">‹</span>
              </button>

              <button
                type="button"
                className="photo-slide-arrow arrow-next"
                onClick={handleNext}
                aria-label="Next photo"
                title="Next photo"
              >
                <span aria-hidden="true">›</span>
              </button>

              <div className="photo-counter-pill" aria-label={`Photo ${safeIndex + 1} of ${totalPhotos}`}>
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

          {/* Action buttons revealed on hover */}
          <div
            className={`photo-hover-actions ${isHovered ? 'visible' : ''}`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="photo-action-btn btn-change"
              onClick={handleTriggerUpload}
              title={`Add another photo to ${selectedMonth?.name}`}
            >
              <span>➕ Add</span>
            </button>

            <button
              type="button"
              className="photo-action-btn btn-zoom"
              onClick={onOpenZoom}
              title="View full size"
            >
              <span>🔍 View</span>
            </button>

            <button
              type="button"
              className="photo-action-btn btn-remove"
              onClick={handleDelete}
              title={`Remove this photo from ${selectedMonth?.name}`}
            >
              <span>🗑️</span>
            </button>
          </div>
        </div>
      ) : (
        /* Empty frame state */
        <div className="photo-empty-prompt">
          {selectedMonth ? (
            <div className="empty-month-active-hint">
              <span className="prompt-sparkle">✦</span>
              <span className="prompt-text">
                Click to add {selectedMonth.name} {activeYear}'s memories
              </span>
              <span className="prompt-subtext">or drag & drop photos here</span>
            </div>
          ) : (
            <div className="empty-unselected-hint">
              <span className="prompt-subtext">Click to choose a month</span>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
